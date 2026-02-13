'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const slides = [
    {
        image: '/images/air-freight.png',
        heading: 'Global Air Freight Solutions',
        description: 'When time is critical, our air freight services ensure your cargo reaches its destination with speed and precision.',
        ctaPrimary: 'Book Cargo',
        ctaSecondary: 'Track Flight',
    },
    {
        image: '/images/sea-freight.png',
        heading: 'Reliable Sea Freight Services',
        description: 'Cost-effective and efficient ocean shipping for large-scale cargo across all major global trade routes.',
        ctaPrimary: 'Get Rates',
        ctaSecondary: 'Schedules',
    },
    {
        image: '/images/road-freight.png',
        heading: 'Efficient Road Transportation',
        description: 'Flexible and reliable door-to-door delivery solutions with our modern fleet of tracked vehicles.',
        ctaPrimary: 'Domestic Delivery',
        ctaSecondary: 'Request Quote',
    },
];

const HeroSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, []);

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 6000);
        return () => clearInterval(timer);
    }, [nextSlide]);

    return (
        <section className="relative h-[85vh] w-full overflow-hidden bg-slate-900">
            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                >
                    {/* Background Image */}
                    <div className="absolute inset-0 scale-105 animate-slow-zoom">
                        <Image
                            src={slide.image}
                            alt={slide.heading}
                            fill
                            className="object-cover"
                            priority={index === 0}
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                        <div className={`max-w-2xl transition-all duration-700 delay-300 transform ${index === currentSlide ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
                            }`}>
                            <div className="inline-block px-3 py-1 rounded bg-orange-500 text-slate-900 font-bold text-xs uppercase tracking-widest mb-6">
                                Premium Logistics
                            </div>
                            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
                                {slide.heading.split(' ').map((word, i) => (
                                    <span key={i} className={i === slides[index].heading.split(' ').length - 1 ? 'text-orange-500' : ''}>
                                        {word}{' '}
                                    </span>
                                ))}
                            </h1>
                            <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed font-light">
                                {slide.description}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="bg-orange-500 hover:bg-orange-400 text-slate-900 font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                                    {slide.ctaPrimary} <ArrowRight className="h-5 w-5" />
                                </button>
                                <button className="bg-transparent hover:bg-white/10 text-white border-2 border-white/30 font-bold py-4 px-8 rounded-full transition-all duration-300 backdrop-blur-sm">
                                    {slide.ctaSecondary}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/30 text-white hover:bg-orange-500 hover:text-slate-900 transition-all duration-300 backdrop-blur-md hidden md:block"
            >
                <ChevronLeft className="h-6 w-6" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/30 text-white hover:bg-orange-500 hover:text-slate-900 transition-all duration-300 backdrop-blur-md hidden md:block"
            >
                <ChevronRight className="h-6 w-6" />
            </button>

            {/* Progress Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`transition-all duration-500 rounded-full ${index === currentSlide ? 'w-10 bg-orange-500 h-2' : 'w-2 bg-white/40 h-2 hover:bg-white/60'
                            }`}
                    />
                ))}
            </div>

            <style jsx>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s linear infinite alternate;
        }
      `}</style>
        </section>
    );
};

export default HeroSlider;
