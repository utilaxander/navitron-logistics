'use client';

import React from 'react';
import Image from 'next/image';
import {
    Globe2,
    Banknote,
    Clock,
    HeadphonesIcon,
    CheckCircle2
} from 'lucide-react';

const benefits = [
    {
        title: 'Global Network',
        description: 'We operate in over 50 countries, ensuring your cargo reaches any destination worldwide with ease.',
        icon: <Globe2 className="h-6 w-6" />,
    },
    {
        title: 'Cost-Effective Solutions',
        description: 'Optimized logistics strategies that reduce overhead costs without compromising on speed or quality.',
        icon: <Banknote className="h-6 w-6" />,
    },
    {
        title: 'Real-Time Monitoring',
        description: '24/7 GPS tracking and automated status updates for complete transparency of your supply chain.',
        icon: <Clock className="h-6 w-6" />,
    },
    {
        title: '24/7 Expert Support',
        description: 'Our dedicated team of logistics experts is available around the clock to assist with your requirements.',
        icon: <HeadphonesIcon className="h-6 w-6" />,
    },
];

const WhyChooseUs = () => {
    return (
        <section className="bg-slate-900 py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Content Side */}
                    <div className="lg:w-1/2">
                        <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-3">Core Advantages</h2>
                        <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-8 leading-tight">
                            Why Choose <span className="text-orange-500">Navitron</span> Logistics?
                        </h3>
                        <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl">
                            We combine modern innovation with cutting-edge technology to deliver superior cargo solutions that keep your business moving forward.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {benefits.map((benefit, index) => (
                                <div key={index} className="flex gap-4 group">
                                    <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-slate-900 transition-all duration-300">
                                        {benefit.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold mb-2 group-hover:text-orange-500 transition-colors">
                                            {benefit.title}
                                        </h4>
                                        <p className="text-slate-400 text-sm leading-relaxed">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 flex items-center gap-4 p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20 w-fit">
                            <CheckCircle2 className="h-6 w-6 text-orange-500" />
                            <span className="text-white font-semibold">ISO 9001:2015 Certified Logistics Provider</span>
                        </div>
                    </div>

                    {/* Image Side */}
                    <div className="lg:w-1/2 relative">
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800 transform lg:rotate-3 hover:rotate-0 transition-transform duration-500">
                            <Image
                                src="/images/why-choose-us.png"
                                alt="Logistics Excellence"
                                width={800}
                                height={600}
                                className="w-full h-auto object-cover"
                            />
                            <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply" />
                        </div>
                        {/* Decorative background elements */}
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -z-1" />
                        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-1" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
