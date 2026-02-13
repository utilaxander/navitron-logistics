'use client';

import React, { useState, useEffect } from 'react';
import {
    Package,
    Truck,
    Clock,
    CheckCircle2,
    Search,
    LayoutDashboard,
    FileText,
    Settings,
    LogOut,
    ChevronRight,
    TrendingUp,
    MapPin,
    ArrowUpRight,
    PlusCircle,
    Inbox,
    X,
    History
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';

const DashboardPage = () => {
    const { data: session } = useSession();
    const [selectedTab, setSelectedTab] = useState('overview');
    const [trackingId, setTrackingId] = useState('');
    const [orders, setOrders] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedShipment, setSelectedShipment] = useState<any>(null);
    const [showTimeline, setShowTimeline] = useState(false);

    useEffect(() => {
        const syncAndFetch = async () => {
            if (session?.user?.email) {
                setIsLoading(true);
                try {
                    await fetch('http://127.0.0.1:8000/api/auth/sync', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            email: session.user.email,
                            full_name: session.user.name || 'Google User',
                            google_id: (session as any).sub || null
                        })
                    });

                    const response = await fetch(`http://localhost:8000/api/orders?email=${session.user.email}`);
                    const data = await response.json();
                    setOrders(Array.isArray(data) ? data : []);
                } catch (error) {
                    console.error("Sync or fetch failed:", error);
                } finally {
                    setIsLoading(false);
                }
            } else {
                setTimeout(() => setIsLoading(false), 2000);
            }
        };

        syncAndFetch();
    }, [session]);

    const handleViewTimeline = async (orderId: string) => {
        try {
            const res = await fetch(`http://localhost:8000/api/shipments/${orderId}`);
            if (res.ok) {
                const data = await res.json();
                setSelectedShipment(data);
                setShowTimeline(true);
            }
        } catch (e) {
            console.error("Timeline fetch failed:", e);
        }
    };

    const stats = [
        { label: "Active Shipments", value: orders.filter(o => o.status === 'In Transit').length.toString(), icon: <Truck className="text-orange-500" />, trend: "Real-time updates" },
        { label: "Delivered Items", value: orders.filter(o => o.status === 'Delivered').length.toString(), icon: <CheckCircle2 className="text-green-500" />, trend: "Total history" },
        { label: "Pending Orders", value: orders.filter(o => o.status === 'Pending' || o.status === 'Processing').length.toString(), icon: <Clock className="text-blue-500" />, trend: "Awaiting action" },
        { label: "Total Spent", value: `$${orders.reduce((acc, o) => acc + (o.price || 0), 0).toLocaleString()}`, icon: <TrendingUp className="text-purple-500" />, trend: "Lifetime value" }
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-72 bg-slate-900 text-white hidden lg:flex flex-col sticky top-0 h-screen">
                <div className="p-8 border-b border-slate-800">
                    <Link href="/" className="flex items-center gap-3">
                        <Package className="h-8 w-8 text-orange-500" />
                        <span className="text-2xl font-black tracking-tighter uppercase italic">Navitron</span>
                    </Link>
                </div>

                <nav className="flex-grow p-6 space-y-2 mt-4">
                    <button onClick={() => setSelectedTab('overview')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all ${selectedTab === 'overview' ? 'bg-orange-500 text-slate-900 shadow-lg shadow-orange-500/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
                        <LayoutDashboard size={20} /> Dashboard
                    </button>
                    <button onClick={() => setSelectedTab('orders')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all ${selectedTab === 'orders' ? 'bg-orange-500 text-slate-900 shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
                        <FileText size={20} /> My Orders
                    </button>
                    {/* Settings... */}
                </nav>

                <div className="p-8 border-t border-slate-800">
                    <button onClick={() => signOut()} className="flex items-center gap-4 text-slate-400 hover:text-orange-500 font-bold transition-colors w-full text-left">
                        <LogOut size={20} /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-6 md:p-12">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-2">
                            Welcome, <span className="text-orange-500">{session?.user?.name || 'Global Partner'}</span>
                        </h1>
                        <p className="text-slate-500 font-medium">Monitoring {orders.length} active shipments across the network.</p>
                    </div>
                </header>

                {isLoading ? (
                    <div className="h-96 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                    </div>
                ) : orders.length === 0 ? (
                    <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl p-20 text-center flex flex-col items-center justify-center space-y-8">
                        <Inbox size={80} className="text-slate-200" />
                        <h2 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter">No Active <span className="text-orange-500">Orders</span></h2>
                        <Link href="/contact" className="bg-slate-900 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase hover:bg-orange-500 hover:text-slate-900 transition-all">Inquire for Services</Link>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                            {stats.map((stat, i) => (
                                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative group overflow-hidden">
                                    <div className="relative z-10">
                                        <div className="mb-4">{stat.icon}</div>
                                        <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                    <tr>
                                        <th className="px-8 py-5">Order ID</th>
                                        <th className="px-8 py-5">Service</th>
                                        <th className="px-8 py-5">Destination</th>
                                        <th className="px-8 py-5">Status</th>
                                        <th className="px-8 py-5">Telemetry</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {orders.map((o, i) => (
                                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-8 py-6 font-mono font-bold italic text-sm text-slate-900">{o.id}</td>
                                            <td className="px-8 py-6 font-bold text-sm">{o.service_type}</td>
                                            <td className="px-8 py-6 text-sm flex items-center gap-2"><MapPin size={14} className="text-orange-500" /> {o.destination}</td>
                                            <td className="px-8 py-6">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${o.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>{o.status}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <button onClick={() => handleViewTimeline(o.id)} className="text-xs font-black text-orange-500 hover:underline uppercase tracking-widest flex items-center gap-2">View History <ArrowUpRight size={14} /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </main>

            {/* Timeline Sidebar Modal */}
            {showTimeline && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setShowTimeline(false)} />
                    <aside className="relative w-full max-w-xl bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
                        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-2xl font-black uppercase italic tracking-tighter">Shipment <span className="text-orange-500">Timeline</span></h3>
                            <button onClick={() => setShowTimeline(false)} className="text-slate-400 hover:text-slate-900 transition-colors"><X size={24} /></button>
                        </div>
                        <div className="flex-grow overflow-y-auto p-12 space-y-12">
                            {selectedShipment?.history?.length > 0 ? (
                                selectedShipment.history.map((event: any, i: number) => (
                                    <div key={i} className="relative pl-10">
                                        {i !== selectedShipment.history.length - 1 && (
                                            <div className="absolute left-[19px] top-4 w-[2px] h-full bg-slate-100" />
                                        )}
                                        <div className="absolute left-0 top-1 p-2 bg-orange-500 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.4)]">
                                            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1">{new Date(event.timestamp).toLocaleString()}</p>
                                            <h4 className="text-xl font-black text-slate-900 mb-2 italic uppercase tracking-tighter">{event.status} — {event.location}</h4>
                                            <p className="text-slate-500 font-medium leading-relaxed">{event.description}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-20">
                                    <History size={60} className="text-slate-200 mx-auto mb-6" />
                                    <p className="text-slate-500 font-bold uppercase italic tracking-tighter">Initializing Telemetry Stream...</p>
                                </div>
                            )}
                        </div>
                        <div className="p-8 border-t border-slate-100 bg-slate-50">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Navitron Logistics High-Precision Tracking V2.05</p>
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
};

export default DashboardPage;
