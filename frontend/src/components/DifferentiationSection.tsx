'use client';

import React from 'react';
import Link from 'next/link';
import {
    Zap,
    Leaf,
    Users,
    ShieldCheck,
    ArrowRight
} from 'lucide-react';

const differentiators = [
    {
        title: 'Precision Logistics',
        description: 'We don\'t just move cargo; we manage it with technical precision and real-time data accuracy.',
        icon: <Zap className="h-8 w-8 text-orange-500" />
    },
    {
        title: 'Ethical & Green',
        description: 'Our operations prioritize sustainability, from carbon-neutral shipping options to ethical supply chain practices.',
        icon: <Leaf className="h-8 w-8 text-orange-500" />
    },
    {
        title: 'Human-Centric Service',
        description: 'We blend advanced technology with a dedicated team that understands your business needs personally.',
        icon: <Users className="h-8 w-8 text-orange-500" />
    },
    {
        title: 'Absolute Transparency',
        description: 'Hidden fees and obscure timelines aren\'t in our vocabulary. You get full visibility from quote to delivery.',
        icon: <ShieldCheck className="h-8 w-8 text-orange-500" />
    }
];

const DifferentiationSection = () => {
    return (
        <section className="bg-slate-50 py-24 border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-3">Our Core Values</h2>
                    <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
                        What Makes <span className="text-orange-500">Navitron</span> Different?
                    </h3>
                    <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto">
                        In a crowded market, we stand out by focusing on what truly matters: reliability, ethics, and innovation. We're not just a vendor; we're your logical growth partner.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {differentiators.map((item, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-start"
                        >
                            <div className="mb-6 p-4 rounded-2xl bg-slate-50 group-hover:bg-orange-50 transition-colors duration-300">
                                {item.icon}
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-500 transition-colors">
                                {item.title}
                            </h4>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link
                        href="/about"
                        className="inline-flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-full font-bold hover:bg-orange-500 hover:text-slate-900 transition-all duration-300 transform hover:scale-105 shadow-2xl group"
                    >
                        Learn More About Us
                        <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default DifferentiationSection;
