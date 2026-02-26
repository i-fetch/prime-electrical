import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <Image
        src="/hero-electrical.jpg"
        alt="Premium electrical installation"
        fill
        className="object-cover -z-10"
        quality={85}
        priority
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-secondary/70 -z-10" />
      
      {/* Animated Accent Lines */}
      <div className="absolute top-1/4 left-0 w-px h-32 bg-gradient-to-b from-accent to-transparent" />
      <div className="absolute bottom-1/4 right-0 w-px h-32 bg-gradient-to-b from-transparent to-accent" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Decorative Top Text */}
        <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-6 animate-fade-in">
          Luxury Electrical Solutions
        </p>

        {/* Main Heading */}
        <h1 className="premium-heading mb-6 animate-slide-up text-balance">
          Powering Excellence.
          <br />
          <span className="text-accent">Engineered for Perfection.</span>
        </h1>

        {/* Subheading */}
        <p className="premium-subheading mb-12 max-w-2xl mx-auto animate-slide-up" style={{animationDelay: '0.2s'}}>
          Premium electrical solutions for luxury homes and commercial facilities. 
          Where precision engineering meets exceptional service.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{animationDelay: '0.4s'}}>
          <button className="px-8 py-3 bg-accent text-primary font-semibold rounded-lg glow-gold-hover transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
            <span>Request Private Consultation</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          
          <button className="px-8 py-3 bg-transparent border-2 border-accent text-accent font-semibold rounded-lg hover:bg-accent/10 transition-all duration-300 hover:scale-105">
            View Our Projects
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <p className="text-accent text-xs uppercase tracking-widest">Scroll to explore</p>
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
