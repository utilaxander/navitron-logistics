'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    MessageSquare,
    Globe,
    ChevronDown,
    ChevronUp,
    Send,
    Linkedin,
    Twitter,
    Facebook,
    Instagram
} from 'lucide-react';

const faqs = [
    {
        question: "How do I track my shipment in real-time?",
        answer: "You can track your shipment using the tracking ID provided in your confirmation email. Simply enter the ID in the 'Tracking' section of our client portal for live GPS updates."
    },
    {
        question: "What items are prohibited from international shipping?",
        answer: "Prohibited items vary by country but generally include hazardous materials, perishables without proper permits, and certain electronics. Our customs experts can provide a detailed list based on your destination."
    },
    {
        question: "Do you offer all-risk cargo insurance?",
        answer: "Yes, we provide comprehensive cargo insurance options that protect against theft, damage, and unforeseen transit risks. We can tailor the coverage based on the value and nature of your goods."
    },
    {
        question: "How long does customs clearance usually take?",
        answer: "While it depends on the complexity of the shipment and the destination country, most standard clearances are completed within 24-48 hours when all documentation is pre-verified by our team."
    }
];

const ContactPage = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you for contacting Navitron. Our expert team will get back to you within 2 hours.');
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[450px] flex items-center justify-center overflow-hidden bg-slate-950">
                <Image
                    src="/images/service-hero.png"
                    alt="Contact Navitron"
                    fill
                    className="object-cover opacity-30 brightness-75 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/20" />
                <div className="relative z-10 text-center px-4 max-w-4xl">
                    <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4">World-Class Support</h2>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tighter italic leading-none">
                        Get In <span className="text-orange-500 underline decoration-4 underline-offset-8">Touch</span>
                    </h1>
                    <p className="text-slate-300 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                        Have a complex logistics challenge? Our team of specialists is ready to design a solution tailored to your business needs 24/7.
                    </p>
                </div>
            </section>

            {/* Main Contact Section */}
            <section className="py-24 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-16">
                        {/* Contact Form Column */}
                        <div className="lg:w-3/5">
                            <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-slate-100 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl group-hover:bg-orange-500/10 transition-colors" />

                                <div className="mb-10">
                                    <h3 className="text-3xl font-black text-slate-900 mb-4 uppercase italic tracking-tighter">Send Us a Message</h3>
                                    <p className="text-slate-500">Typical response time: <span className="text-orange-600 font-bold italic">Under 2 Hours</span></p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder="John Doe"
                                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-slate-900 font-medium placeholder:text-slate-300"
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
                                            <input
                                                required
                                                type="email"
                                                placeholder="john@company.com"
                                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-slate-900 font-medium placeholder:text-slate-300"
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Company</label>
                                            <input
                                                type="text"
                                                placeholder="Your Company Name"
                                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-slate-900 font-medium placeholder:text-slate-300"
                                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Subject</label>
                                            <select
                                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-slate-900 font-medium appearance-none"
                                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            >
                                                <option>General Logistics Inquiry</option>
                                                <option>Rate Request / Quote</option>
                                                <option>Customs & Compliance</option>
                                                <option>Strategic Partnership</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Message</label>
                                        <textarea
                                            required
                                            placeholder="Tell us about your logistics needs..."
                                            rows={5}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-slate-900 font-medium placeholder:text-slate-300"
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-slate-900 text-white rounded-2xl py-5 font-black text-lg uppercase tracking-widest hover:bg-orange-500 hover:text-slate-900 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 shadow-xl"
                                    >
                                        Transmit Information
                                        <Send size={20} />
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Information Column */}
                        <div className="lg:w-2/5 flex flex-col gap-8">
                            {/* Direct Channels */}
                            <div className="bg-slate-950 p-10 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
                                <div className="absolute bottom-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-[80px]" />
                                <h3 className="text-2xl font-black mb-8 uppercase italic tracking-tighter">Direct Channels</h3>
                                <div className="space-y-8">
                                    <div className="flex items-start gap-5 group">
                                        <div className="bg-orange-500 p-4 rounded-2xl text-slate-950 group-hover:rotate-12 transition-transform shadow-lg">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Global Hotline</p>
                                            <p className="text-xl font-bold">+1 (800) NAVI-TRON</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-5 group">
                                        <div className="bg-orange-500 p-4 rounded-2xl text-slate-950 group-hover:rotate-12 transition-transform shadow-lg">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Support Email</p>
                                            <p className="text-xl font-bold">ops@navitron.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-5 group">
                                        <div className="bg-orange-500 p-4 rounded-2xl text-slate-950 group-hover:rotate-12 transition-transform shadow-lg">
                                            <Clock size={24} />
                                        </div>
                                        <div>
                                            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Response Guarantee</p>
                                            <p className="text-xl font-bold">24/7/365 Available</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* HQ details */}
                            <div className="bg-slate-50 p-10 rounded-[40px] border border-slate-100 shadow-xl">
                                <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase italic tracking-tighter">Headquarters</h3>
                                <div className="flex gap-4 mb-4">
                                    <MapPin className="text-orange-500 flex-shrink-0" size={24} />
                                    <p className="text-slate-600 font-medium">
                                        123 Logistics Plaza, Financial District,<br />
                                        Singapore 048583
                                    </p>
                                </div>
                                <div className="flex gap-4 mb-8">
                                    <Globe className="text-orange-500 flex-shrink-0" size={24} />
                                    <p className="text-slate-600 font-medium">Main Hub: Singapore (SGP)</p>
                                </div>

                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Follow Operations</h4>
                                <div className="flex gap-4">
                                    {[Linkedin, Twitter, Facebook, Instagram].map((Icon, idx) => (
                                        <Link key={idx} href="#" className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 border border-slate-200 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all shadow-sm">
                                            <Icon size={20} />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-slate-50 relative">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-3">Intelligence Hub</h2>
                        <h3 className="text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tighter">Frequently <span className="text-orange-500">Asked</span></h3>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="w-full px-8 py-6 flex items-center justify-between text-left group"
                                >
                                    <span className="text-lg font-black text-slate-900 uppercase italic tracking-tight group-hover:text-orange-500 transition-colors">
                                        {faq.question}
                                    </span>
                                    {openFaq === index ? (
                                        <ChevronUp className="text-orange-500" />
                                    ) : (
                                        <ChevronDown className="text-slate-300 group-hover:text-orange-500" />
                                    )}
                                </button>
                                {openFaq === index && (
                                    <div className="px-8 pb-8 text-slate-600 leading-relaxed font-medium">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Locations Map Placeholder */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative h-[600px] w-full rounded-[60px] overflow-hidden bg-slate-100 group">
                        <Image
                            src="/images/sea-freight.png"
                            alt="Global Locations"
                            fill
                            className="object-cover opacity-10 group-hover:scale-105 transition-transform duration-[2000ms]"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-t from-slate-900/50 to-transparent">
                            <div className="bg-orange-500 p-6 rounded-3xl mb-8 shadow-2xl animate-bounce">
                                <MapPin size={48} className="text-slate-950" />
                            </div>
                            <h3 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase italic tracking-tighter shadow-sm">
                                A Presence In <span className="text-orange-500">50+</span> Nations
                            </h3>
                            <p className="text-slate-200 text-xl font-bold max-w-xl mb-10">
                                From Singapore to San Francisco, we are where your cargo needs to be.
                            </p>
                            <button className="bg-white text-slate-900 px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-orange-500 transition-colors shadow-2xl active:scale-95">
                                Explore Global Network
                            </button>
                        </div>

                        {/* Decorative Dots for Cities */}
                        <div className="absolute top-[30%] left-[20%] w-4 h-4 bg-orange-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(249,115,22,0.8)]" />
                        <div className="absolute top-[45%] left-[75%] w-4 h-4 bg-orange-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(249,115,22,0.8)]" />
                        <div className="absolute top-[60%] left-[50%] w-4 h-4 bg-orange-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(249,115,22,0.8)]" />
                        <div className="absolute top-[25%] left-[85%] w-4 h-4 bg-orange-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(249,115,22,0.8)]" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
