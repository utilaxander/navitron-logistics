'use client';

import React from 'react';
import {
    Truck,
    Globe,
    FileCheck,
    Warehouse,
    PackageSearch,
    Ship,
    GitBranch,
    MapPin,
    ShieldCheck,
    Settings2,
    ArrowRight
} from 'lucide-react';

const services = [
    {
        title: 'Freight Transportation',
        description: 'Safe and timely delivery of goods through our wide-reaching land transportation network.',
        icon: <Truck className="h-8 w-8" />,
    },
    {
        title: 'International Shipping',
        description: 'Expert global connectivity across continents with optimized shipping routes and timelines.',
        icon: <Globe className="h-8 w-8" />,
    },
    {
        title: 'Customs Clearance',
        description: 'Fast and hassle-free customs documentation and clearance for your international cargo.',
        icon: <FileCheck className="h-8 w-8" />,
    },
    {
        title: 'Warehousing & Storage',
        description: 'Secure, temperature-controlled, and flexible storage solutions for all types of inventory.',
        icon: <Warehouse className="h-8 w-8" />,
    },
    {
        title: 'Cargo Handling & Packaging',
        description: 'Professional handling and industrial-grade packaging to ensure maximum protection.',
        icon: <PackageSearch className="h-8 w-8" />,
    },
    {
        title: 'Freight Forwarding',
        description: 'Strategic management of freight movement across multiple transport modes worldwide.',
        icon: <Ship className="h-8 w-8" />,
    },
    {
        title: 'Supply Chain Management',
        description: 'End-to-end supply chain optimization to increase efficiency and reduce operational costs.',
        icon: <GitBranch className="h-8 w-8" />,
    },
    {
        title: 'Tracking & Monitoring',
        description: 'Real-time GPS tracking and 24/7 monitoring for complete visibility of your shipments.',
        icon: <MapPin className="h-8 w-8" />,
    },
    {
        title: 'Insurance Services',
        description: 'Comprehensive transit insurance to protect your investment against unforeseen risks.',
        icon: <ShieldCheck className="h-8 w-8" />,
    },
    {
        title: 'Specialized Logistics',
        description: 'Customized solutions for over-dimensional, hazardous, or high-value specialized cargo.',
        icon: <Settings2 className="h-8 w-8" />,
    },
];

const ServicesSection = () => {
    return (
        <section className="bg-slate-50 py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-3">What We Do</h2>
                        <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                            Our Comprehensive <span className="text-orange-500">Logistics</span> Solutions
                        </h3>
                    </div>
                    <p className="text-slate-600 max-w-md">
                        We provide specialized logistics services tailored to meet the unique demands of global commerce and industrial supply chains.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
                        >
                            <div className="mb-6 p-4 rounded-xl bg-slate-50 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300 inline-block w-fit">
                                {service.icon}
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-500 transition-colors">
                                {service.title}
                            </h4>
                            <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                                {service.description}
                            </p>
                            <button className="flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:text-orange-500 transition-colors">
                                Learn More <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
