'use client';

import React from 'react';
import Link from 'next/link';
import {
    Facebook,
    Twitter,
    Linkedin,
    Instagram,
    Mail,
    Phone,
    MapPin,
    Send,
    Ship,
    ChevronRight
} from 'lucide-react';

const Footer = () => {
    const services = [
        "Freight Transportation",
        "International Shipping",
        "Customs Clearance",
        "Warehousing & Storage",
        "Cargo Handling & Packaging",
        "Freight Forwarding",
        "Supply Chain Management",
        "Tracking & Monitoring",
        "Insurance Services",
        "Specialized Logistics"
    ];

    const quickLinks = [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Our Services", href: "/services" },
        { name: "Careers", href: "/careers" },
        { name: "Get a Quote", href: "/quote" }
    ];

    return (
        <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Info */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2 text-white">
                            <div className="bg-orange-500 p-2 rounded-lg">
                                <Ship className="h-6 w-6 text-slate-900" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter uppercase italic">
                                Navitron<span className="text-orange-500">Logistics</span>
                            </span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Global logistics solutions tailored to your business needs. We bridge distances with precision, efficiency, and absolute reliability.
                        </p>
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <Link
                                    key={i}
                                    href="#"
                                    className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 hover:text-slate-900 transition-all duration-300"
                                >
                                    <Icon size={18} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
                            Our Services
                        </h4>
                        <ul className="grid grid-cols-1 gap-3">
                            {services.map((service, index) => (
                                <li key={index}>
                                    <Link
                                        href="/services"
                                        className="text-sm hover:text-orange-500 hover:translate-x-1 transition-all duration-300 flex items-center gap-2"
                                    >
                                        <ChevronRight size={14} className="text-orange-500" />
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
                            Quick Links
                        </h4>
                        <ul className="space-y-4">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        href={link.href}
                                        className="text-sm hover:text-orange-500 transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8 pt-8 border-t border-slate-800">
                            <h5 className="text-white font-bold text-sm mb-4">Contact Info</h5>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm">
                                    <MapPin size={16} className="text-orange-500" />
                                    <span>123 Logistics Way, Port City</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <Phone size={16} className="text-orange-500" />
                                    <span>+1 (234) 567-890</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <Mail size={16} className="text-orange-500" />
                                    <span>support@navitron.com</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
                            Newsletter
                        </h4>
                        <p className="text-sm text-slate-400 mb-6">
                            Subscribe to stay updated with our latest logistics insights and global shipping news.
                        </p>
                        <form className="relative group" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full bg-slate-800 border-none rounded-full py-4 px-6 text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all placeholder:text-slate-500"
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-2 bottom-2 bg-orange-500 text-slate-900 px-4 rounded-full hover:bg-orange-400 transition-colors"
                                aria-label="Subscribe"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                        <div className="mt-10 p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
                            <p className="text-xs text-orange-500 leading-relaxed font-medium">
                                "Moving the world forward, one shipment at a time."
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
                    <p>© {new Date().getFullYear()} Navitron Logistics Inc. All rights reserved.</p>
                    <div className="flex space-x-6">
                        <Link href="/privacy" className="hover:text-orange-500 transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-orange-500 transition-colors">Terms of Service</Link>
                        <Link href="/cookies" className="hover:text-orange-500 transition-colors">Cookie Settings</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
