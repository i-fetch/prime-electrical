import Image from 'next/image';

const highlights = [
  { icon: '✓', text: 'Fully Licensed & Insured' },
  { icon: '✓', text: '15+ Years of Excellence' },
  { icon: '✓', text: 'Certified Master Electricians' },
  { icon: '✓', text: '24/7 Priority Emergency Service' },
];

const whyChoose = [
  { title: 'Precision Engineering', description: 'Every installation meets the highest standards of precision and excellence.' },
  { title: 'Unmatched Safety Standards', description: 'Advanced safety protocols and certifications ensure your protection.' },
  { title: 'Premium Materials Only', description: 'We use only the finest electrical components and materials.' },
  { title: 'Discreet & Professional Service', description: 'Our team respects your space and privacy while delivering excellence.' },
  { title: 'On-Time Project Delivery', description: 'Committed to meeting or exceeding your project timelines.' },
  { title: 'Transparent High-End Pricing', description: 'Clear, fair pricing with no hidden fees or surprises.' },
];

export function About() {
  return (
    <>
      {/* About Company Section */}
      <section className="py-20 md:py-32 bg-secondary relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left - Image */}
            <div className="relative">
              <Image
                src="/team-professional.jpg"
                alt="Professional electricians team"
                width={500}
                height={600}
                className="rounded-xl object-cover animate-fade-in"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-accent/20 to-transparent" />
            </div>

            {/* Right - Content */}
            <div className="animate-slide-up">
              <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">About PrimeVolt Elite</p>
              
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                Engineering Excellence Since 2009
              </h2>
              
              <p className="text-foreground/80 text-lg leading-relaxed mb-8">
                PrimeVolt Elite Electrical represents the pinnacle of professional electrical services. 
                With over 15 years of experience serving luxury residential and commercial properties, 
                we've built our reputation on precision, reliability, and uncompromising quality.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-primary/50 rounded-lg border border-border hover:border-accent transition-colors">
                    <span className="text-accent text-xl font-bold">{highlight.icon}</span>
                    <span className="text-foreground/80 text-sm font-medium">{highlight.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 md:py-32 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Our Commitment</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Why Choose PrimeVolt Elite
            </h2>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChoose.map((item, index) => (
              <div
                key={index}
                className="p-8 rounded-xl bg-secondary/50 border border-border hover:border-accent hover:bg-secondary transition-all duration-300 group cursor-pointer"
                style={{ animation: `slide-up 0.6s ease-out forwards`, animationDelay: `${index * 0.1}s` }}
              >
                {/* Accent Top Border */}
                <div className="absolute top-0 left-0 w-12 h-1 bg-accent rounded-r group-hover:w-full transition-all duration-300" />

                <div className="relative pt-4">
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
