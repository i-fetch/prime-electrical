'use client';

import Image from 'next/image';
import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'Luxury Mansion Smart Home',
    location: 'Pacific Heights, San Francisco',
    description: 'Complete smart home electrical infrastructure with advanced automation systems.',
    image: '/project-1.jpg',
    tags: ['Smart Home', 'Residential']
  },
  {
    id: 2,
    title: 'Commercial Tower Infrastructure',
    location: 'Downtown Financial District',
    description: 'Large-scale commercial electrical systems for a 40-story office building.',
    image: '/project-2.jpg',
    tags: ['Commercial', 'Infrastructure']
  },
  {
    id: 3,
    title: 'Estate Solar Installation',
    location: 'Malibu Estates',
    description: 'Premium solar panel installation with backup power systems.',
    image: '/project-3.jpg',
    tags: ['Solar', 'Energy']
  },
];

export function Portfolio() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-primary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 -left-96 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Featured Work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Portfolio & Case Studies
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Explore our most prestigious projects showcasing premium electrical installations
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative rounded-xl overflow-hidden cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image Container */}
              <div className="relative h-80 overflow-hidden bg-secondary">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Dark Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent transition-all duration-300 ${
                  hoveredId === project.id ? 'opacity-100' : 'opacity-70'
                }`} />

                {/* Top Accent Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-transparent" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                {/* Tags */}
                <div className="flex gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-semibold text-accent bg-primary/60 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-foreground/80 text-sm mb-3 flex items-center gap-2">
                    <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {project.location}
                  </p>
                  <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* CTA Link */}
                  <button className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:gap-3 transition-all duration-300 group/btn">
                    View Case Study
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Border */}
              <div className={`absolute inset-0 rounded-xl border transition-colors duration-300 pointer-events-none ${
                hoveredId === project.id ? 'border-accent' : 'border-border'
              }`} />
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-accent text-primary font-semibold rounded-lg glow-gold-hover transition-all duration-300 hover:scale-105 inline-flex items-center gap-2">
            View All Projects
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
