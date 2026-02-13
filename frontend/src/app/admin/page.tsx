'use client';

import React, { useState, useEffect } from 'react';
import {
    BarChart3,
    Users,
    Globe2,
    TrendingUp,
    Activity,
    Package,
    AlertCircle,
    MoreVertical,
    Plus,
    Ship,
    Plane,
    Truck,
    Search,
    CheckCircle2,
    X,
    MapPin,
    ChevronRight,
    ClipboardList
} from 'lucide-react';
import Link from 'next/link';

const AdminPanel = () => {
    const [selectedView, setSelectedView] = useState('insights');
    const [orders, setOrders] = useState<any[]>([]);
    const [users, setUsers] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showOrderModal, setShowOrderModal] = useState(false);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<any>(null);

    // Update state
    const [updateData, setUpdateData] = useState({
        status: 'In Transit',
        city: '',
        description: ''
    });

    // Form state
    const [newOrder, setNewOrder] = useState({
        id: '',
        service_type: 'Air Freight',
        origin: '',
        destination: '',
        price: 0,
        status: 'Pending',
        customerEmail: ''
    });

    const fetchData = async () => {
        try {
            const [ordersRes, usersRes] = await Promise.all([
                fetch('http://127.0.0.1:8000/api/orders'),
                fetch('http://127.0.0.1:8000/api/admin/users')
            ]);

            const ordersData = await ordersRes.json();
            const usersData = await usersRes.json();

            setOrders(Array.isArray(ordersData) ? ordersData : []);
            setUsers(Array.isArray(usersData) ? usersData : []);
        } catch (error) {
            console.error("Dashboard fetch failed:", error);
            setOrders([]);
            setUsers([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:8000/api/admin/orders?email=${newOrder.customerEmail}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: newOrder.id,
                    service_type: newOrder.service_type,
                    origin: newOrder.origin,
                    destination: newOrder.destination,
                    price: newOrder.price,
                    status: newOrder.status,
                    date: new Date().toISOString()
                })
            });
            if (res.ok) {
                alert('Order created successfully!');
                setShowOrderModal(false);
                fetchData();
                setNewOrder({
                    id: '',
                    service_type: 'Air Freight',
                    origin: '',
                    destination: '',
                    price: 0,
                    status: 'Pending',
                    customerEmail: ''
                });
            } else {
                const errorData = await res.json();
                alert(`Failed: ${errorData.detail || 'Unknown error'}`);
            }
        } catch (error) {
            console.error("Order creation failed:", error);
        }
    };

    const handleUpdateShipment = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:8000/api/admin/shipments/${selectedOrder.id}/update?status=${updateData.status}&city=${updateData.city}&description=${encodeURIComponent(updateData.description)}`, {
                method: 'POST'
            });
            if (res.ok) {
                alert('Shipment status updated and pushed to client!');
                setShowUpdateModal(false);
                fetchData();
                setUpdateData({ status: 'In Transit', city: '', description: '' });
            }
        } catch (error) {
            console.error("Update failed:", error);
        }
    };

    const metrics = [
        { label: "Daily Revenue", value: `$${(orders || []).reduce((acc, o) => acc + (o.price || 0), 0).toLocaleString()}`, change: "+14.2%", icon: <TrendingUp className="text-green-500" /> },
        { label: "Active Clients", value: (users?.length || 0).toString(), change: "+2 today", icon: <Users className="text-blue-500" /> },
        { label: "Live Shipments", value: (orders || []).filter(o => o.status === 'In Transit').length, change: "98% on-time", icon: <Activity className="text-orange-500" /> },
        { label: "Pending Approvals", value: (orders || []).filter(o => o.status === 'Pending').length, change: "High Priority", icon: <AlertCircle className="text-red-500" /> }
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white flex">
            {/* Admin Sidebar */}
            <aside className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col fixed h-full z-20">
                <div className="p-8 border-b border-slate-800 flex items-center gap-3">
                    <div className="bg-orange-500 p-2 rounded-xl">
                        <Globe2 className="h-6 w-6 text-slate-950" />
                    </div>
                    <div>
                        <span className="text-xl font-black tracking-tighter uppercase italic block leading-none">
                            Navitron <span className="text-orange-500">HQ</span>
                        </span>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Global Admin Console</span>
                    </div>
                </div>

                <nav className="p-6 space-y-2 flex-grow">
                    <button onClick={() => setSelectedView('insights')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all ${selectedView === 'insights' ? 'bg-white/10 text-orange-500' : 'text-slate-400 hover:text-white'}`}>
                        <BarChart3 size={20} /> Operational Insights
                    </button>
                    <button onClick={() => setSelectedView('orders')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all ${selectedView === 'orders' ? 'bg-white/10 text-orange-500' : 'text-slate-400 hover:text-white'}`}>
                        <Package size={20} /> Order Management
                    </button>
                    <button onClick={() => setSelectedView('clients')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all ${selectedView === 'clients' ? 'bg-white/10 text-orange-500' : 'text-slate-400 hover:text-white'}`}>
                        <Users size={20} /> Client Directory
                    </button>
                </nav>
            </aside>

            {/* Admin Main View */}
            <main className="flex-grow ml-80 p-12">
                <header className="flex justify-between items-end mb-16">
                    <div>
                        <h2 className="text-slate-500 text-xs font-black uppercase tracking-[0.3em] mb-4">Command Center</h2>
                        <h1 className="text-6xl font-black uppercase italic tracking-tighter leading-none">
                            {selectedView === 'insights' ? 'System Overview' : selectedView === 'orders' ? 'Order Control' : 'Client Base'}
                        </h1>
                    </div>
                    <button
                        onClick={() => setShowOrderModal(true)}
                        className="bg-orange-500 text-slate-950 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 hover:bg-orange-400 transition-all active:scale-95 shadow-[0_0_30px_rgba(249,115,22,0.3)]"
                    >
                        <Plus size={18} /> Add Real Order
                    </button>
                </header>

                {selectedView === 'insights' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        {metrics.map((m, i) => (
                            <div key={i} className="bg-slate-900 p-8 rounded-[35px] border border-slate-800 hover:border-slate-700 transition-all shadow-xl group">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="bg-slate-950 p-4 rounded-2xl group-hover:rotate-12 transition-transform">{m.icon}</div>
                                    <MoreVertical className="text-slate-700" size={20} />
                                </div>
                                <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">{m.label}</p>
                                <h3 className="text-4xl font-black mb-1">{m.value}</h3>
                                <p className="text-xs font-bold text-orange-500">{m.change}</p>
                            </div>
                        ))}
                    </div>
                )}

                {selectedView === 'orders' && (
                    <div className="bg-slate-900 rounded-[40px] border border-slate-800 p-10 shadow-2xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-slate-500 text-[10px] font-black uppercase tracking-widest border-b border-slate-800">
                                    <th className="px-6 py-4">Tracking ID</th>
                                    <th className="px-6 py-4">Service</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Destination</th>
                                    <th className="px-6 py-4">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/50">
                                {orders.map((o, i) => (
                                    <tr key={i} className="hover:bg-slate-800/30 transition-colors group">
                                        <td className="px-6 py-6 font-mono text-sm text-orange-500 italic">{o.id}</td>
                                        <td className="px-6 py-6 text-sm font-bold">{o.service_type}</td>
                                        <td className="px-6 py-6">
                                            <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-black ${o.status === 'Delivered' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                                                o.status === 'In Transit' ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' :
                                                    'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                                                }`}>
                                                {o.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6 text-sm font-bold flex items-center gap-2">
                                            <MapPin size={14} className="text-orange-500" /> {o.destination}
                                        </td>
                                        <td className="px-6 py-6">
                                            <button
                                                onClick={() => {
                                                    setSelectedOrder(o);
                                                    setUpdateData({ ...updateData, city: o.destination });
                                                    setShowUpdateModal(true);
                                                }}
                                                className="text-xs font-black text-orange-500 hover:text-white uppercase tracking-widest transition-colors"
                                            >
                                                Push Update
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {selectedView === 'clients' && (
                    <div className="bg-slate-900 rounded-[40px] border border-slate-800 p-10 shadow-2xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-slate-500 text-[10px] font-black uppercase tracking-widest border-b border-slate-800">
                                    <th className="px-6 py-4">Full Name</th>
                                    <th className="px-6 py-4">Email Address</th>
                                    <th className="px-6 py-4">Role</th>
                                    <th className="px-6 py-4">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/50">
                                {users.map((u, i) => (
                                    <tr key={i} className="hover:bg-slate-800/30 transition-colors group">
                                        <td className="px-6 py-6 text-sm font-bold">{u.full_name}</td>
                                        <td className="px-6 py-6 text-sm text-slate-400">{u.email}</td>
                                        <td className="px-6 py-6">
                                            <span className="px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-full text-[10px] uppercase font-black">{u.role}</span>
                                        </td>
                                        <td className="px-6 py-6">
                                            <button
                                                onClick={() => {
                                                    setNewOrder({ ...newOrder, customerEmail: u.email });
                                                    setShowOrderModal(true);
                                                }}
                                                className="text-xs font-black text-orange-500 hover:text-white uppercase tracking-widest transition-colors flex items-center gap-2"
                                            >
                                                Assign Order <Plus size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>

            {/* Update Status Modal */}
            {showUpdateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-xl p-6">
                    <div className="bg-slate-900 w-full max-w-xl rounded-[40px] border border-slate-800 shadow-2xl overflow-hidden relative">
                        <button onClick={() => setShowUpdateModal(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">
                            <X size={24} />
                        </button>
                        <div className="p-12">
                            <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-8 italic">Update <span className="text-orange-500">Timeline</span></h3>
                            <p className="text-slate-500 text-sm font-bold mb-8 italic">Modifying tracking for ID: <span className="text-orange-500">{selectedOrder?.id}</span></p>

                            <form onSubmit={handleUpdateShipment} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Shipment Status</label>
                                    <select
                                        value={updateData.status}
                                        onChange={e => setUpdateData({ ...updateData, status: e.target.value })}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 text-white appearance-none outline-none focus:ring-2 focus:ring-orange-500"
                                    >
                                        <option>Pending</option>
                                        <option>Processing</option>
                                        <option>In Transit</option>
                                        <option>Custom Clearance</option>
                                        <option>Out for Delivery</option>
                                        <option>Delivered</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Current Hub/Location</label>
                                    <input
                                        type="text"
                                        placeholder="E.g. Shanghai Gateway"
                                        value={updateData.city}
                                        onChange={e => setUpdateData({ ...updateData, city: e.target.value })}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Manual Timeline entry</label>
                                    <textarea
                                        placeholder="Detailed description for the customer..."
                                        value={updateData.description}
                                        onChange={e => setUpdateData({ ...updateData, description: e.target.value })}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all h-32 resize-none"
                                    />
                                </div>
                                <button type="submit" className="w-full bg-orange-500 text-slate-950 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-400 transition-all shadow-xl shadow-orange-500/20 active:scale-95">
                                    Append to Timeline
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Create Order Modal */}
            {showOrderModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-6">
                    <div className="bg-slate-900 w-full max-w-2xl rounded-[40px] border border-slate-800 shadow-2xl overflow-hidden relative">
                        <button onClick={() => setShowOrderModal(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">
                            <X size={24} />
                        </button>
                        <div className="p-12">
                            <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-8 italic">Initialize <span className="text-orange-500">Logistics Flow</span></h3>
                            <form onSubmit={handleCreateOrder} className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Shipment ID</label>
                                        <input type="text" placeholder="NAV-XXXX-XP" value={newOrder.id} onChange={e => setNewOrder({ ...newOrder, id: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-orange-500 outline-none transition-all font-mono" required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Customer Email</label>
                                        <input type="email" placeholder="client@example.com" value={newOrder.customerEmail} onChange={e => setNewOrder({ ...newOrder, customerEmail: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-orange-500 outline-none transition-all text-white" required />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <input type="text" placeholder="Origin (e.g. SGP)" value={newOrder.origin} onChange={e => setNewOrder({ ...newOrder, origin: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 text-white" required />
                                    <input type="text" placeholder="Destination (e.g. LHR)" value={newOrder.destination} onChange={e => setNewOrder({ ...newOrder, destination: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 text-white" required />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <input type="number" placeholder="Price ($)" value={newOrder.price || ''} onChange={e => setNewOrder({ ...newOrder, price: parseFloat(e.target.value) })} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 text-white" required />
                                    <select value={newOrder.service_type} onChange={e => setNewOrder({ ...newOrder, service_type: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 appearance-none text-slate-500">
                                        <option>Air Freight</option>
                                        <option>Sea Freight</option>
                                        <option>Road Freight</option>
                                    </select>
                                </div>
                                <button type="submit" className="w-full bg-orange-500 text-slate-950 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-400 transition-all shadow-xl shadow-orange-500/10">
                                    Commit Data to Ledger
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPanel;
