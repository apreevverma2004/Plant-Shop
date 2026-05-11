import { useState } from 'react';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Plants', href: '#trending' },
  { label: 'Shop', href: '#top-selling' },
  { label: 'Blog', href: '#' },
  { label: 'Contact', href: '#footer' },
];

const CATEGORIES = [
  { label: 'Indoor Plants', href: '#' },
  { label: 'Outdoor Plants', href: '#' },
  { label: 'O₂ Plants', href: '#o2' },
  { label: 'Succulents', href: '#' },
  { label: 'Rare Plants', href: '#' },
  { label: 'Plant Bundles', href: '#' },
];

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-text-secondary hover:border-lime/40 hover:text-lime transition-all duration-200"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer id="footer" className="bg-surface border-t border-white/5 text-white" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-lime rounded-full flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#0A0F0A">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2-8 2C14 7 13 12 13 12c4 0 6-4 6-4-2 0-5 1-5 1s-4 1-5.5 3C7 14 6 15.5 6 17c0 .66.12 1.29.34 1.89L3.82 21.34A21 21 0 013 15C3 9 10 6 17 8z" />
                </svg>
              </div>
              <span className="font-display text-xl font-bold">
                Plant<span className="text-lime">Co</span>
              </span>
            </a>
            <p className="font-body text-sm text-text-secondary leading-relaxed mb-6">
              Bringing the beauty of nature into your home. Premium plants, expert care tips, and fast delivery nationwide.
            </p>
            <div className="flex gap-3">
              <SocialIcon href="#" label="Facebook">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="Instagram">
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="Twitter">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5 text-sm tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="font-body text-sm text-text-secondary hover:text-lime transition-colors duration-200 flex items-center gap-1.5 group">
                    <span className="w-3 h-px bg-lime/30 group-hover:w-5 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5 text-sm tracking-wider uppercase">Categories</h3>
            <ul className="space-y-3">
              {CATEGORIES.map((cat) => (
                <li key={cat.label}>
                  <a href={cat.href} className="font-body text-sm text-text-secondary hover:text-lime transition-colors duration-200 flex items-center gap-1.5 group">
                    <span className="w-3 h-px bg-lime/30 group-hover:w-5 transition-all duration-200" />
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5 text-sm tracking-wider uppercase">Newsletter</h3>
            <p className="font-body text-sm text-text-secondary leading-relaxed mb-5">
              Get plant care tips, exclusive deals, and new arrivals straight to your inbox.
            </p>
            {subscribed ? (
              <div className="bg-lime/10 border border-lime/20 rounded-xl p-4 text-lime font-body text-sm text-center">
                🌱 You're subscribed!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-surface-3 border border-white/8 rounded-xl px-4 py-3 font-body text-sm text-white placeholder-text-secondary focus:outline-none focus:border-lime/40 transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="w-full btn-primary justify-center"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-text-secondary">
            © 2025 PlantCo. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="font-body text-xs text-text-secondary hover:text-lime transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
