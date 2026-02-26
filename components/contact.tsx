'use client';

import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setLoading(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', projectType: '', budget: '', message: '' });
    
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-primary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Let's Design Your Power Solution
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Schedule a private consultation with our team to discuss your electrical needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Contact Info Cards */}
          <div className="bg-secondary/50 border border-border rounded-xl p-8 hover:border-accent hover:bg-secondary transition-all duration-300">
            <div className="text-4xl mb-4">📍</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Office Location</h3>
            <p className="text-foreground/70">123 Premium Ave, Tech City, CA 94105</p>
          </div>

          <div className="bg-secondary/50 border border-border rounded-xl p-8 hover:border-accent hover:bg-secondary transition-all duration-300">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Phone</h3>
            <p className="text-foreground/70">(555) 123-4567</p>
          </div>

          <div className="bg-secondary/50 border border-border rounded-xl p-8 hover:border-accent hover:bg-secondary transition-all duration-300">
            <div className="text-4xl mb-4">⏰</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Hours</h3>
            <p className="text-foreground/70">24/7 Emergency Service Available</p>
          </div>
        </div>

        {/* Form Section */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-3">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300"
                placeholder="Your Name"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-3">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-3">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300"
                  placeholder="(555) 000-0000"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="projectType" className="block text-sm font-semibold text-foreground mb-3">
                  Type of Project
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300"
                >
                  <option value="">Select project type</option>
                  <option value="residential">Luxury Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="smart-home">Smart Home</option>
                  <option value="solar">Solar Installation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-semibold text-foreground mb-3">
                  Budget Range
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300"
                >
                  <option value="">Select budget range</option>
                  <option value="10k-25k">$10K - $25K</option>
                  <option value="25k-50k">$25K - $50K</option>
                  <option value="50k-100k">$50K - $100K</option>
                  <option value="100k+">$100K+</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-3">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300 resize-none"
                placeholder="Tell us about your project..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-8 py-4 bg-accent text-primary font-semibold rounded-lg glow-gold-hover transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Request Consultation
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>

            {submitted && (
              <div className="p-4 bg-accent/10 border border-accent rounded-lg text-accent text-sm font-medium">
                ✓ Thank you! We'll be in touch soon.
              </div>
            )}
          </form>

          {/* Info Section */}
          <div className="flex flex-col justify-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Why Schedule a Consultation?</h3>
                <ul className="space-y-4 text-foreground/70">
                  <li className="flex gap-3">
                    <span className="text-accent font-bold flex-shrink-0">✓</span>
                    <span>Expert assessment of your electrical needs</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold flex-shrink-0">✓</span>
                    <span>Customized solutions tailored to your property</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold flex-shrink-0">✓</span>
                    <span>Transparent pricing with no hidden costs</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold flex-shrink-0">✓</span>
                    <span>Project timeline and detailed planning</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 bg-secondary/50 border border-border rounded-xl">
                <p className="text-foreground/80 leading-relaxed">
                  Our team is committed to understanding your vision and delivering electrical solutions that exceed expectations.
                  Every consultation is complimentary and confidential.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
