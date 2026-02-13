'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Ship, ChevronRight } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="bg-orange-500 p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <Ship className="h-6 w-6 text-slate-900" />
            </div>
            <span className="text-2xl font-bold tracking-tighter">
              NAVITRON<span className="text-orange-500 underline decoration-2 underline-offset-4">LOGISTICS</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:block h-full">
            <div className="ml-10 flex items-center space-x-6 h-full">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-3 py-2 rounded-md text-sm font-medium hover:text-orange-500 transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-full flex items-center gap-6 ml-4">
                <Link
                  href="/quote"
                  className="bg-orange-500 text-slate-900 px-6 py-2 rounded-full font-bold text-sm hover:bg-orange-400 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                >
                  Get Quote <ChevronRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="px-3 py-2 rounded-md text-sm font-medium hover:text-orange-500 transition-colors duration-300 border border-slate-700 hover:border-orange-500/50"
                >
                  Login
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-orange-500 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[600px] opacity-100 border-t border-slate-700' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 py-6 space-y-2 bg-slate-800">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block px-3 py-3 rounded-md text-base font-medium hover:text-orange-500 hover:bg-slate-700 transition-all"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 space-y-3">
            <Link
              href="/quote"
              className="block w-full text-center bg-orange-500 text-slate-900 px-3 py-4 rounded-md font-bold text-base shadow-lg active:scale-95 transition-transform"
              onClick={() => setIsOpen(false)}
            >
              Get A Quote
            </Link>
            <Link
              href="/login"
              className="block w-full text-center border-2 border-slate-600 text-white px-3 py-4 rounded-md font-bold text-base active:scale-95 transition-transform"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
