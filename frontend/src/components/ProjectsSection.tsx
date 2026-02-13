'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink, CheckCircle } from 'lucide-react';

const projects = [
    {
        title: 'Energy Infrastructure Expansion',
        category: 'Heavy Lift & Oversized',
        description: 'Safe transport of 45-meter wind turbine blades across complex mountainous terrain for a major renewable energy farm.',
        image: '/images/project-energy.png',
        results: ['100% On-time Delivery', 'Zero Safety Incidents'],
    },
    {
        title: 'Global Automotive Distribution',
        category: 'International Sea Freight',
        description: 'Managed the end-to-end maritime logistics for over 2,500 vehicles from manufacturing plants to international dealerships.',
        image: '/images/project-automotive.png',
        results: ['20% Cost Reduction', 'Real-time GPS Tracking'],
    },
    {
        title: 'Pharma Cold Chain Network',
        category: 'Temperature Controlled',
        description: 'Deployment of a specialized cold chain solution for high-value vaccines requiring strict -20°C maintenance across 12 countries.',
        image: '/images/project-pharma.png',
        results: ['Precision Temp Control', 'Global FDA Compliance'],
    },
];

const ProjectsSection = () => {
    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-3">Our Track Record</h2>
                    <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                        Delivering Success on a <span className="text-orange-500">Global Scale</span>
                    </h3>
                    <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg">
                        Explore how Navitron Logistics solves the most challenging supply chain problems for industry leaders worldwide.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative bg-slate-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col"
                        >
                            {/* Image Container */}
                            <div className="relative h-64 overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    width={600}
                                    height={400}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <span className="text-white font-bold flex items-center gap-2">
                                        View Case Study <ExternalLink className="h-4 w-4" />
                                    </span>
                                </div>
                                <div className="absolute top-4 left-4">
                                    <span className="bg-orange-500 text-slate-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                        {project.category}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8 flex flex-col flex-grow">
                                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-500 transition-colors">
                                    {project.title}
                                </h4>
                                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                    {project.description}
                                </p>

                                <div className="mt-auto pt-6 border-t border-slate-200">
                                    <div className="space-y-2">
                                        {project.results.map((result, rIdx) => (
                                            <div key={rIdx} className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                                                <CheckCircle className="h-4 w-4 text-orange-500" />
                                                {result}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-orange-500 hover:text-slate-900 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto">
                        View All Projects <ExternalLink className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
