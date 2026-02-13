from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel
from sqlalchemy.orm import Session
import database, models
from passlib.context import CryptContext

# Create database tables
models.Base.metadata.create_all(bind=database.engine)

# Password hashing setup
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password):
    return pwd_context.hash(password)

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

app = FastAPI(title="Navitron Logistics API")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Pydantic Models for API ---
class UserSync(BaseModel):
    email: str
    full_name: str
    google_id: Optional[str] = None

class UserAuth(BaseModel):
    email: str
    password: str
    full_name: Optional[str] = None

class UserOut(BaseModel):
    id: int
    email: str
    full_name: str
    role: str

    class Config:
        from_attributes = True

class ShipmentStatus(BaseModel):
    timestamp: datetime
    location: str
    status: str
    description: str

    class Config:
        from_attributes = True
    tracking_number: str
    origin: str
    destination: str
    current_status: str
    estimated_delivery: datetime
    history: List[ShipmentStatus]

class OrderOut(BaseModel):
    id: str
    service_type: str
    date: datetime
    status: str
    origin: str
    destination: str
    price: float

    class Config:
        from_attributes = True

# --- Mock Data ---
mock_orders = [
    {
        "id": "NAV-8293-XP",
        "service_type": "Air Freight",
        "date": datetime(2025, 2, 10, 14, 30),
        "status": "In Transit",
        "origin": "Singapore (SGP)",
        "destination": "London (LHR)",
        "price": 1250.00
    },
    {
        "id": "NAV-1044-SEA",
        "service_type": "Sea Freight",
        "date": datetime(2025, 2, 1, 9, 15),
        "status": "Delivered",
        "origin": "Shanghai (SHA)",
        "destination": "Rotterdam (RTM)",
        "price": 3400.00
    }
]

mock_shipments = {
    "NAV-8293-XP": {
        "tracking_number": "NAV-8293-XP",
        "origin": "Singapore (SGP)",
        "destination": "London (LHR)",
        "current_status": "In Transit - Custom Clearance",
        "estimated_delivery": datetime(2025, 2, 15),
        "history": [
            {"timestamp": datetime(2025, 2, 10, 14, 30), "location": "Singapore Hub", "status": "Picked Up", "description": "Package received at our main gateway."},
            {"timestamp": datetime(2025, 2, 11, 20, 00), "location": "In Transit", "status": "Departed", "description": "Flight NLT-771 departed Singapore."},
            {"timestamp": datetime(2025, 2, 12, 11, 45), "location": "London (LHR)", "status": "Arrived", "description": "Cargo arrived at Heathrow Terminal 4."},
        ]
    }
}

# --- API Endpoints ---

@app.get("/")
async def root():
    return {"message": "Welcome to Navitron Logistics API - Era of Innovation 2025"}

@app.post("/api/auth/signup", response_model=UserOut)
async def signup(user_data: UserAuth, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.email == user_data.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    new_user = models.User(
        email=user_data.email,
        full_name=user_data.full_name or "New Client",
        hashed_password=get_password_hash(user_data.password),
        role="customer"
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/api/auth/login", response_model=UserOut)
async def login(user_data: UserAuth, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.email == user_data.email).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="Email not found")
    
    if not db_user.hashed_password or not verify_password(user_data.password, db_user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect password")
        
    return db_user

@app.post("/api/auth/sync", response_model=UserOut)
async def sync_user(user_data: UserSync, db: Session = Depends(database.get_db)):
    # Check if user exists
    db_user = db.query(models.User).filter(models.User.email == user_data.email).first()
    
    if db_user:
        # Update google_id if it's missing (link account)
        if not db_user.google_id and user_data.google_id:
            db_user.google_id = user_data.google_id
            db.commit()
            db.refresh(db_user)
        return db_user
    
    # Create new user for Google login
    new_user = models.User(
        email=user_data.email,
        full_name=user_data.full_name,
        google_id=user_data.google_id,
        role="customer" 
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.get("/api/admin/users", response_model=List[UserOut])
async def get_users(db: Session = Depends(database.get_db)):
    return db.query(models.User).all()

@app.get("/api/orders", response_model=List[OrderOut])
async def get_orders(email: Optional[str] = None, db: Session = Depends(database.get_db)):
    if email:
        user = db.query(models.User).filter(models.User.email == email).first()
        if user:
            return user.orders
        return []
    return db.query(models.Order).all()

@app.get("/api/shipments/{tracking_number}")
async def get_shipment(tracking_number: str, db: Session = Depends(database.get_db)):
    shipment = db.query(models.Shipment).filter(models.Shipment.tracking_number == tracking_number).first()
    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")
    return {
        "tracking_number": shipment.tracking_number,
        "current_city": shipment.current_city,
        "history": shipment.history
    }

@app.post("/api/admin/orders", response_model=OrderOut)
async def create_order(order_data: OrderOut, email: str, db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.email == email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    new_order = models.Order(
        id=order_data.id,
        service_type=order_data.service_type,
        origin=order_data.origin,
        destination=order_data.destination,
        price=order_data.price,
        status=order_data.status,
        user_id=user.id
    )
    db.add(new_order)
    
    # Also initialize a shipment for it
    new_shipment = models.Shipment(
        tracking_number=new_order.id,
        current_city=new_order.origin
    )
    db.add(new_shipment)
    
    db.commit()
    db.refresh(new_order)
    return new_order

@app.post("/api/admin/shipments/{tracking_number}/update")
async def update_shipment(
    tracking_number: str, 
    status: str, 
    city: str, 
    lat: float = 0.0, 
    lng: float = 0.0, 
    description: Optional[str] = None,
    db: Session = Depends(database.get_db)
):
    shipment = db.query(models.Shipment).filter(models.Shipment.tracking_number == tracking_number).first()
    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")
    
    shipment.current_city = city
    shipment.current_lat = lat
    shipment.current_lng = lng
    
    # Update the linked order status too
    if shipment.order:
        shipment.order.status = status
    
    # Add an event
    new_event = models.ShipmentEvent(
        shipment_id=shipment.id,
        location=city,
        status=status,
        description=description or f"Shipment reached {city}."
    )
    db.add(new_event)
    
    db.commit()
    return {"message": "Update pushed to customer dashboard"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
