'use client';

import React, { useState, useEffect, useRef } from 'react';

interface CountUpProps {
    end: number;
    duration?: number;
    suffix?: string;
    decimals?: number;
}

const CountUp: React.FC<CountUpProps> = ({ end, duration = 2000, suffix = "", decimals = 0 }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef<HTMLSpanElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (countRef.current) {
            observer.observe(countRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTimestamp: number | null = null;
        const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentCount = progress * end;

            setCount(currentCount);

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [end, duration, isVisible]);

    return (
        <span ref={countRef}>
            {count.toLocaleString(undefined, {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
            })}
            {suffix}
        </span>
    );
};

const StatsSection = () => {
    const stats = [
        {
            label: 'We Have',
            value: 50,
            suffix: '+',
            sublabel: 'Global Offices',
            color: 'text-orange-500'
        },
        {
            label: 'Liquid Cargo',
            value: 3.5,
            suffix: ' Million Kilo Litres',
            decimals: 1,
            sublabel: 'Annual lifting capacity',
            color: 'text-orange-500'
        },
        {
            label: 'Dry Cargo',
            value: 12,
            suffix: ' Million Metric Tons',
            sublabel: 'Annual lifting capacity',
            color: 'text-orange-500'
        }
    ];

    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 text-center mb-20 tracking-tight">
                    Navitron at a <span className="text-orange-500 underline decoration-4 underline-offset-8">Glance</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <span className="text-slate-600 font-bold uppercase tracking-widest text-sm mb-4">
                                {stat.label}
                            </span>
                            <div className={`text-5xl md:text-6xl font-black mb-4 ${stat.color}`}>
                                <CountUp
                                    end={stat.value}
                                    suffix={stat.suffix}
                                    decimals={stat.decimals || 0}
                                />
                            </div>
                            <p className="text-slate-900 font-bold text-lg">
                                {stat.sublabel}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
