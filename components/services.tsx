'use client';

import { useState } from 'react';

const services = [
  {
    id: 1,
    title: 'Luxury Residential Electrical Systems',
    description: 'Custom-designed electrical infrastructure for high-end residential properties with premium materials and precision installation.',
    icon: '🏛️'
  },
  {
    id: 2,
    title: 'Smart Home & Automation Installation',
    description: 'Integrate cutting-edge smart home technology seamlessly into your luxury residence with professional design and setup.',
    icon: '🎛️'
  },
  {
    id: 3,
    title: 'Commercial Electrical Infrastructure',
    description: 'Robust, scalable electrical systems designed for commercial facilities, offices, and high-demand industrial environments.',
    icon: '🏢'
  },
  {
    id: 4,
    title: 'Solar & Energy Backup Systems',
    description: 'Sustainable energy solutions with premium solar installations and reliable backup power systems for continuous operation.',
    icon: '☀️'
  },
  {
    id: 5,
    title: 'Generator & Power Solutions',
    description: 'Professional generator installation and power solutions ensuring uninterrupted electricity supply during emergencies.',
    icon: '⚡'
  },
  {
    id: 6,
    title: 'Advanced Wiring & Panel Upgrades',
    description: 'Complete electrical panel upgrades and advanced wiring systems designed for modern electrical demands and safety.',
    icon: '🔌'
  },
];

export function Services() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="services" className="py-20 md:py-32 bg-primary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Premium Services</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Elite Electrical Solutions
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Comprehensive electrical services tailored for luxury residential and commercial properties
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group relative p-8 rounded-xl transition-all duration-300 animate-slide-up bg-secondary/50 border border-border hover:border-accent hover:bg-secondary cursor-pointer glow-gold-hover`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Border Accent */}
              <div className="absolute top-0 left-0 w-12 h-1 bg-accent rounded-r transition-all duration-300 group-hover:w-full" />

              {/* Icon */}
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Explore Button */}
              <button className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:gap-3 transition-all duration-300">
                Explore Service
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>

              {/* Hover Background */}
              <div className={`absolute inset-0 rounded-xl bg-gradient-to-br from-accent/5 to-transparent -z-10 transition-opacity duration-300 ${hoveredId === service.id ? 'opacity-100' : 'opacity-0'}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
