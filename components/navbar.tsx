'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-accent/50 z-50" 
        style={{
          width: '0%',
          animation: 'none'
        }}
        id="scroll-progress"
      />

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'glass-effect border-b border-border' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center group-hover:glow-gold transition-all duration-300">
                <span className="text-primary font-bold text-lg">⚡</span>
              </div>
              <span className="hidden sm:block text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                PrimeVolt Elite
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link href="#services" className="text-foreground/80 hover:text-accent transition-colors text-sm font-medium">
                Services
              </Link>
              <Link href="#portfolio" className="text-foreground/80 hover:text-accent transition-colors text-sm font-medium">
                Portfolio
              </Link>
              <Link href="#testimonials" className="text-foreground/80 hover:text-accent transition-colors text-sm font-medium">
                Testimonials
              </Link>
              <Link href="#contact" className="text-foreground/80 hover:text-accent transition-colors text-sm font-medium">
                Contact
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 border-t border-border">
              <Link href="#services" className="block px-4 py-2 text-foreground/80 hover:text-accent hover:bg-secondary rounded-lg transition-colors">
                Services
              </Link>
              <Link href="#portfolio" className="block px-4 py-2 text-foreground/80 hover:text-accent hover:bg-secondary rounded-lg transition-colors">
                Portfolio
              </Link>
              <Link href="#testimonials" className="block px-4 py-2 text-foreground/80 hover:text-accent hover:bg-secondary rounded-lg transition-colors">
                Testimonials
              </Link>
              <Link href="#contact" className="block px-4 py-2 text-foreground/80 hover:text-accent hover:bg-secondary rounded-lg transition-colors">
                Contact
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Floating CTA Button */}
      <button className="fixed bottom-8 right-8 bg-accent text-primary font-semibold px-6 py-3 rounded-lg glow-gold-hover transition-all duration-300 z-40 hover:scale-105 md:flex hidden items-center gap-2 shadow-2xl">
        <span>Request Consultation</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>

      <script>{`
        window.addEventListener('scroll', () => {
          const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
          const progress = document.getElementById('scroll-progress');
          if (progress) progress.style.width = scrolled + '%';
        });
      `}</script>
    </>
  );
}
