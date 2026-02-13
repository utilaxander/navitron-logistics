'use client';

import React from 'react';
import Image from 'next/image';
import {
    Target,
    History,
    Award,
    Globe,
    ShieldCheck,
    Users,
    Zap,
    Leaf
} from 'lucide-react';
import Link from 'next/link';

const values = [
    {
        title: "Precision",
        description: "In logistics, every millimeter and second counts. We pride ourselves on surgical accuracy in every delivery.",
        icon: <Zap className="h-8 w-8 text-orange-500" />
    },
    {
        title: "Sustainability",
        description: "We lead the industry toward a greener future with carbon-neutral shipping options and eco-efficient routes.",
        icon: <Leaf className="h-8 w-8 text-orange-500" />
    },
    {
        title: "Integrity",
        description: "Transparency isn't just a buzzword; it's our foundational law. Honest pricing and honest timelines.",
        icon: <ShieldCheck className="h-8 w-8 text-orange-500" />
    },
    {
        title: "Collaboration",
        description: "We don't work for you; we work with you. Your goals are our metrics for success.",
        icon: <Users className="h-8 w-8 text-orange-500" />
    }
];

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-slate-950">
                <Image
                    src="/images/service-hero.png"
                    alt="About Navitron"
                    fill
                    className="object-cover opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 to-slate-950" />
                <div className="relative z-10 text-center px-4">
                    <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4">Established 2025</h2>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tighter italic">
                        Moving the <span className="text-orange-500">World</span> Forward
                    </h1>
                    <p className="text-slate-300 text-xl max-w-3xl mx-auto font-medium leading-relaxed">
                        Navitron Logistics is a global leader in supply chain innovation, connecting businesses with excellence across every continent.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <div className="mb-12">
                                <div className="flex items-center gap-3 mb-4">
                                    <Target className="text-orange-500 h-8 w-8" />
                                    <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Our Mission</h2>
                                </div>
                                <p className="text-slate-600 text-lg leading-relaxed">
                                    To provide seamless, tech-enabled logistics solutions that empower businesses to scale globally without friction. We aim to be the most reliable link in your supply chain, combining human expertise with cutting-edge data.
                                </p>
                            </div>
                            <div className="mb-12">
                                <div className="flex items-center gap-3 mb-4">
                                    <Globe className="text-orange-500 h-8 w-8" />
                                    <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Our Vision</h2>
                                </div>
                                <p className="text-slate-600 text-lg leading-relaxed">
                                    To redefine the future of logistics through sustainability and digital transformation, creating a world where cargo moves with zero waste and absolute transparency.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="relative h-[500px] w-full rounded-[40px] overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/why-choose-us.png"
                                    alt="Our Operations"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-10 -left-10 bg-slate-950 p-10 rounded-[30px] border-l-8 border-orange-500 shadow-2xl max-w-xs hidden md:block">
                                <p className="text-white font-black text-4xl mb-2">2025</p>
                                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">The Era of Innovation</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-24 bg-slate-50 border-y border-slate-200">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex p-4 rounded-2xl bg-orange-500/10 mb-8">
                        <History className="text-orange-500 h-10 w-10" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 uppercase italic tracking-tighter">
                        Our <span className="text-orange-500">Story</span>
                    </h2>
                    <div className="space-y-6 text-slate-600 text-lg leading-relaxed text-left md:text-center">
                        <p>
                            Founded in 2025, Navitron was born from a vision to bridge the gap between traditional logistics and the digital future. We started with the latest technology and a simple promise: to treat every shipment as if it were our own.
                        </p>
                        <p>
                            As global trade enters a new era, so do we. We've built our infrastructure on real-time data and AI-driven optimization from day one, creating a network that spans over 50 countries.
                        </p>
                        <p>
                            Today, Navitron Logistics stands as the next-generation leader in supply chain management. We move millions of tons of cargo with a focus on efficiency, sustainability, and absolute transparency.
                        </p>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-3">Foundational Pillars</h2>
                        <h3 className="text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tighter">
                            The Navitron <span className="text-orange-500">Values</span>
                        </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((v, i) => (
                            <div key={i} className="group p-10 rounded-3xl bg-slate-50 border-b-4 border-transparent hover:border-orange-500 transition-all duration-300 hover:shadow-xl">
                                <div className="mb-6">{v.icon}</div>
                                <h4 className="text-xl font-black text-slate-900 mb-4 uppercase italic">{v.title}</h4>
                                <p className="text-slate-600 text-sm leading-relaxed">{v.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA section */}
            <section className="py-24 bg-slate-950 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-4xl md:text-6xl font-black text-white mb-10 uppercase italic tracking-tighter">
                        Build Your <span className="text-orange-500">Legacy</span> With Us
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link
                            href="/contact"
                            className="bg-orange-500 text-slate-900 px-10 py-5 rounded-full font-black text-lg hover:bg-orange-400 transition-all transform hover:scale-105 shadow-2xl"
                        >
                            Get in Touch Today
                        </Link>
                        <Link
                            href="/services"
                            className="border-2 border-white/20 text-white px-10 py-5 rounded-full font-black text-lg hover:border-orange-500 hover:text-orange-500 transition-all"
                        >
                            Explore Our Services
                        </Link>
                    </div>
                </div>
                <div className="absolute top-0 left-0 w-full h-full opacity-20">
                    <Image
                        src="/images/sea-freight.png"
                        alt="Background"
                        fill
                        className="object-cover"
                    />
                </div>
            </section>
        </div>
    );
}
