'use client';

import React from 'react';
import Image from 'next/image';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
    {
        title: "Freight Transportation",
        description: "Reliable and efficient land-based transport solutions for all types of cargo. Our fleet is equipped to handle everything from standard shipments to oversized loads with precision and care.",
        image: "/images/service-freight.png",
        features: ["Heavy-duty Fleet", "GPS Tracking", "Last-mile Delivery"]
    },
    {
        title: "International Shipping",
        description: "Connect your business to the world. We offer comprehensive sea and air freight services reaching over 150 countries, ensuring your products cross borders seamlessly.",
        image: "/images/service-shipping.png",
        features: ["Global Network", "Port-to-Port", "Door-to-Door"]
    },
    {
        title: "Customs Clearance",
        description: "Navigating international trade regulations can be complex. Our experts handle all documentation and compliance, ensuring your goods move through customs without delays.",
        image: "/images/service-customs.png",
        features: ["Documentation", "Duty Management", "Regulatory Compliance"]
    },
    {
        title: "Warehousing & Storage",
        description: "State-of-the-art storage facilities with advanced inventory management. Our secure warehouses provide short-term and long-term solutions for various cargo types.",
        image: "/images/service-warehousing.png",
        features: ["Climate Controlled", "24/7 Security", "Inventory Management"]
    },
    {
        title: "Cargo Handling & Packaging",
        description: "Specialized handling for fragile, high-value, or hazardous materials. We provide professional packaging services to ensure safety during transit.",
        image: "/images/service-freight.png",
        features: ["Expert Handling", "Custom Packaging", "Hazardous Logistics"]
    },
    {
        title: "Freight Forwarding",
        description: "Optimized logistics planning tailored to your budget and timeline. We coordinate with multiple carriers to find the fastest and most cost-effective routes.",
        image: "/images/service-shipping.png",
        features: ["Route Optimization", "Carrier Management", "Cost Savings"]
    },
    {
        title: "Supply Chain Management",
        description: "End-to-end supply chain solutions that drive efficiency. We analyze your processes to reduce waste and improve delivery speeds across your entire network.",
        image: "/images/service-warehousing.png",
        features: ["Process Optimization", "Vendor Management", "Analytics"]
    },
    {
        title: "Tracking & Monitoring",
        description: "Absolute transparency for every shipment. Our real-time monitoring systems keep you updated on the status and location of your cargo 24/7.",
        image: "/images/service-shipping.png",
        features: ["Live GPS Updates", "Instant Alerts", "Client Portal"]
    },
    {
        title: "Insurance Services",
        description: "Peace of mind for your assets. We provide comprehensive cargo insurance options to protect your shipments against unforeseen risks during transit.",
        image: "/images/service-freight.png",
        features: ["All-risk Coverage", "Fast Claims", "Liability Protection"]
    },
    {
        title: "Specialized Logistics",
        description: "Tailored solutions for unique industry needs, including energy, aerospace, and pharma. We handle the projects others find too complex.",
        image: "/images/service-specialized.png",
        features: ["Project Cargo", "White Glove Service", "Industry Specific"]
    }
];

export default function ServicesPage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="/images/service-hero.png"
                    alt="Services Hero"
                    fill
                    className="object-cover brightness-50"
                />
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter italic">
                        Navitron <span className="text-orange-500">Expertise</span>
                    </h1>
                    <p className="text-slate-200 text-lg max-w-2xl mx-auto font-medium">
                        Comprehensive logistics solutions designed to empower your global business footprint.
                    </p>
                </div>
            </section>

            {/* Services Content */}
            <section className="py-24 space-y-32">
                {services.map((service, index) => (
                    <div key={index} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                            {/* Image Side - Hidden on Mobile */}
                            <div className="hidden lg:block lg:w-1/2 relative group">
                                <div className="relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-50">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                                </div>
                                {/* Decorative Elements */}
                                <div className={`absolute -z-10 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl ${index % 2 !== 0 ? '-top-10 -left-10' : '-bottom-10 -right-10'}`} />
                            </div>

                            {/* Text Side */}
                            <div className="lg:w-1/2">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="w-12 h-1 bg-orange-500 rounded-full"></span>
                                    <span className="text-orange-500 font-bold uppercase tracking-widest text-xs">Service {index + 1}</span>
                                </div>
                                <h2 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                                    {service.title}
                                </h2>
                                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                                    {service.description}
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                    {service.features.map((feature, fIndex) => (
                                        <div key={fIndex} className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 group hover:border-orange-500/30 transition-colors">
                                            <CheckCircle2 className="h-5 w-5 text-orange-500" />
                                            <span className="font-bold text-slate-800 text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href="/quote"
                                    className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-orange-500 hover:text-slate-900 transition-all duration-300 transform hover:scale-105 shadow-xl group"
                                >
                                    Request a Quote
                                    <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            {/* CTA Section - Fixed & Improved */}
            <section className="relative py-32 overflow-hidden bg-slate-950">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/project-energy.png"
                        alt="Contact Background"
                        fill
                        className="object-cover opacity-30 grayscale"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/60" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="lg:flex lg:items-center lg:justify-between gap-12">
                        <div className="lg:w-2/3">
                            <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4">Partner with Navitron</h2>
                            <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-8 uppercase italic tracking-tighter">
                                Ready to <span className="text-orange-500">Transform</span> Your Supply Chain?
                            </h3>
                            <p className="text-slate-300 text-xl leading-relaxed max-w-xl mb-10">
                                Join hundreds of global leaders who trust Navitron for precision logistics and ethical shipping solutions.
                            </p>
                        </div>
                        <div className="lg:w-1/3 flex flex-col sm:flex-row lg:flex-col gap-5">
                            <Link
                                href="/quote"
                                className="inline-flex items-center justify-center gap-3 bg-orange-500 text-slate-900 px-10 py-5 rounded-full font-black text-lg hover:bg-orange-400 transition-all duration-300 shadow-2xl hover:scale-105"
                            >
                                Get a Precise Quote
                                <ArrowRight className="h-6 w-6" />
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center gap-3 border-2 border-white/20 text-white px-10 py-5 rounded-full font-black text-lg hover:border-orange-500 hover:text-orange-500 transition-all duration-300 bg-white/5 backdrop-blur-sm"
                            >
                                Talk to an Expert
                            </Link>
                        </div>
                    </div>

                    {/* Trust Elements */}
                    <div className="mt-20 pt-10 border-t border-white/10 flex flex-wrap justify-center lg:justify-start gap-10 opacity-50">
                        <div className="flex items-center gap-2 text-white font-bold text-sm tracking-widest uppercase italic">
                            <CheckCircle2 className="text-orange-500 h-5 w-5" /> 24/7 Global Support
                        </div>
                        <div className="flex items-center gap-2 text-white font-bold text-sm tracking-widest uppercase italic">
                            <CheckCircle2 className="text-orange-500 h-5 w-5" /> All-Risk Insurance
                        </div>
                        <div className="flex items-center gap-2 text-white font-bold text-sm tracking-widest uppercase italic">
                            <CheckCircle2 className="text-orange-500 h-5 w-5" /> Real-time Tracking
                        </div>
                    </div>
                </div>

                {/* Decorative Accents */}
                <div className="absolute top-1/2 -right-20 w-80 h-80 bg-orange-500/20 rounded-full blur-[100px] -translate-y-1/2" />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]" />
            </section>
        </div>
    );
}
