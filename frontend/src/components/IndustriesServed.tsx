'use client';

import React from 'react';
import {
    Factory,
    Car,
    ShieldCheck,
    FlaskConical,
    Cpu,
    Package,
    Pill,
    ShoppingCart
} from 'lucide-react';

const industries = [
    { name: 'Energy & Petrochemicals', icon: <Factory className="h-10 w-10" /> },
    { name: 'Automotive', icon: <Car className="h-10 w-10" /> },
    { name: 'Defence & Government', icon: <ShieldCheck className="h-10 w-10" /> },
    { name: 'Chemicals', icon: <FlaskConical className="h-10 w-10" /> },
    { name: 'Technology', icon: <Cpu className="h-10 w-10" /> },
    { name: 'Consumer Goods', icon: <Package className="h-10 w-10" /> },
    { name: 'Pharma', icon: <Pill className="h-10 w-10" /> },
    { name: 'Retail', icon: <ShoppingCart className="h-10 w-10" /> },
];

const IndustriesServed = () => {
    return (
        <section className="relative bg-slate-900 py-24 overflow-hidden">
            {/* Background Decorative Lines */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                    <line x1="-10%" y1="100%" x2="110%" y2="0" stroke="white" strokeWidth="1" strokeDasharray="10,10" />
                    <line x1="-10%" y1="80%" x2="110%" y2="-20%" stroke="white" strokeWidth="1" strokeDasharray="10,10" />
                    <line x1="-10%" y1="120%" x2="110%" y2="20%" stroke="white" strokeWidth="1" strokeDasharray="10,10" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                        Industries & <span className="text-orange-500">Departments</span> We Serve
                    </h2>
                    <div className="h-1 w-24 bg-orange-500 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8">
                    {industries.map((industry, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center group cursor-pointer"
                        >
                            <div className="mb-6 p-6 rounded-2xl bg-slate-800 border border-slate-700 text-orange-500 transition-all duration-300 transform group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-slate-900 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]">
                                {industry.icon}
                            </div>
                            <h3 className="text-white text-center font-bold text-sm md:text-base tracking-wide group-hover:text-orange-500 transition-colors">
                                {industry.name}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustriesServed;
