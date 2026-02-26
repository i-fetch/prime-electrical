import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-sm">⚡</span>
              </div>
              <span className="font-bold text-foreground">PrimeVolt Elite</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Premium electrical solutions for luxury homes and commercial facilities.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#services" className="text-foreground/60 hover:text-accent text-sm transition-colors">
                  Residential Systems
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-foreground/60 hover:text-accent text-sm transition-colors">
                  Smart Home
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-foreground/60 hover:text-accent text-sm transition-colors">
                  Commercial
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-foreground/60 hover:text-accent text-sm transition-colors">
                  Solar Systems
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-foreground/60 hover:text-accent text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#portfolio" className="text-foreground/60 hover:text-accent text-sm transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="#testimonials" className="text-foreground/60 hover:text-accent text-sm transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-foreground/60 hover:text-accent text-sm transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-foreground/60 text-sm flex items-center gap-2">
                📞 <span>(555) 123-4567</span>
              </li>
              <li className="text-foreground/60 text-sm flex items-center gap-2">
                ✉️ <span>info@primevolt.com</span>
              </li>
              <li className="text-foreground/60 text-sm flex items-center gap-2">
                📍 <span>Tech City, CA</span>
              </li>
              <li className="text-foreground/60 text-sm">
                🕐 24/7 Emergency Available
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <p className="text-foreground/50 text-sm">
            © {currentYear} PrimeVolt Elite Electrical. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-lg bg-secondary hover:bg-secondary border border-border hover:border-accent transition-all duration-300 flex items-center justify-center hover:text-accent text-foreground/60">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20v-7.21h-2.4V9.25h2.4V7.31c0-2.39 1.46-3.71 3.61-3.71 1.02 0 1.9.08 2.16.11v2.5h-1.48c-1.16 0-1.39.55-1.39 1.37v1.79h2.77l-.36 2.54h-2.41V20" />
              </svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-lg bg-secondary hover:bg-secondary border border-border hover:border-accent transition-all duration-300 flex items-center justify-center hover:text-accent text-foreground/60">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9 5.75 9 5.75" />
              </svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-lg bg-secondary hover:bg-secondary border border-border hover:border-accent transition-all duration-300 flex items-center justify-center hover:text-accent text-foreground/60">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
              </svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-lg bg-secondary hover:bg-secondary border border-border hover:border-accent transition-all duration-300 flex items-center justify-center hover:text-accent text-foreground/60">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm3.6 5.2v6.4c0 1.1-.9 2-2 2h-3.2c-1.1 0-2-.9-2-2V7.2c0-1.1.9-2 2-2h3.2c1.1 0 2 .9 2 2z" />
              </svg>
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex gap-6">
            <Link href="#" className="text-foreground/50 hover:text-accent text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-foreground/50 hover:text-accent text-xs transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Top Line */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
    </footer>
  );
}
