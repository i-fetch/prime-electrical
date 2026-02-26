'use client';

import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Michael Chen',
    property: 'Luxury Residence',
    rating: 5,
    text: 'PrimeVolt Elite transformed our home\'s electrical system. Their attention to detail and professionalism is unmatched. Highly recommended for any luxury installation.',
    initials: 'MC'
  },
  {
    id: 2,
    name: 'Sarah Williams',
    property: 'Smart Home Installation',
    rating: 5,
    text: 'Exceptional service from start to finish. The team was punctual, clean, and delivered beyond expectations. Our smart home system is flawless.',
    initials: 'SW'
  },
  {
    id: 3,
    name: 'James Richardson',
    property: 'Commercial Building',
    rating: 5,
    text: 'Working with PrimeVolt Elite on our commercial project was a pleasure. Their expertise and reliability are exactly what we needed for our office tower.',
    initials: 'JR'
  },
  {
    id: 4,
    name: 'Isabella Martinez',
    property: 'Solar Installation',
    rating: 5,
    text: 'Outstanding craftsmanship and customer service. They guided us through every step of our solar installation. Worth every penny.',
    initials: 'IM'
  },
];

export function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoSlide, setAutoSlide] = useState(true);

  useEffect(() => {
    if (!autoSlide) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    setAutoSlide(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setAutoSlide(false);
  };

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-secondary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Client Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            What Our Clients Say
          </h2>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Slides */}
          <div className="relative h-96 md:h-80 rounded-xl overflow-hidden">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`absolute inset-0 p-8 md:p-12 bg-primary border border-border rounded-xl transition-all duration-500 flex flex-col justify-between ${
                  index === currentSlide
                    ? 'opacity-100 translate-y-0'
                    : index < currentSlide
                    ? 'opacity-0 translate-y-10'
                    : 'opacity-0 -translate-y-10'
                }`}
              >
                {/* Content */}
                <div>
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-foreground text-lg leading-relaxed">
                    "{testimonial.text}"
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 mt-8 pt-8 border-t border-border">
                  <div className="w-14 h-14 bg-gradient-to-br from-accent to-accent/70 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold text-lg">{testimonial.initials}</span>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold">{testimonial.name}</p>
                    <p className="text-foreground/60 text-sm">{testimonial.property}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex gap-4">
            <button
              onClick={prevSlide}
              className="p-3 bg-secondary border border-border hover:border-accent rounded-lg transition-all duration-300 hover:bg-secondary hover:text-accent text-foreground/60"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="p-3 bg-secondary border border-border hover:border-accent rounded-lg transition-all duration-300 hover:bg-secondary hover:text-accent text-foreground/60"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-20">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index);
                  setAutoSlide(false);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-accent w-8'
                    : 'bg-border hover:bg-foreground/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
