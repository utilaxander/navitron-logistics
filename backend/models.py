from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    full_name = Column(String)
    hashed_password = Column(String, nullable=True) # Nullable for Google users
    google_id = Column(String, unique=True, index=True, nullable=True)
    role = Column(String, default="customer") # "admin" or "customer"
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    orders = relationship("Order", back_populates="owner")

class Order(Base):
    __tablename__ = "orders"

    id = Column(String, primary_key=True, index=True) # e.g., NAV-8293-XP
    service_type = Column(String)
    origin = Column(String)
    destination = Column(String)
    price = Column(Float)
    status = Column(String, default="Pending") # "Pending", "In Transit", "Delivered"
    user_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    owner = relationship("User", back_populates="orders")
    shipment = relationship("Shipment", back_populates="order", uselist=False)

class Shipment(Base):
    __tablename__ = "shipments"

    id = Column(Integer, primary_key=True, index=True)
    tracking_number = Column(String, ForeignKey("orders.id"), unique=True)
    current_lat = Column(Float, nullable=True)
    current_lng = Column(Float, nullable=True)
    current_city = Column(String, nullable=True)
    estimated_delivery = Column(DateTime, nullable=True)
    
    order = relationship("Order", back_populates="shipment")
    events = relationship("ShipmentEvent", back_populates="shipment")

class ShipmentEvent(Base):
    __tablename__ = "shipment_events"

    id = Column(Integer, primary_key=True, index=True)
    shipment_id = Column(Integer, ForeignKey("shipments.id"))
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    location = Column(String)
    status = Column(String)
    description = Column(String)

    shipment = relationship("Shipment", back_populates="events")
