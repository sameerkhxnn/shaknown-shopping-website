'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Twitter, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const footerLinks = {
  Shop: [
    { name: 'New Arrivals', href: '/shop?filter=new' },
    { name: 'Collections', href: '/collections' },
    { name: '3D Showroom', href: '/3d-collection' },
    { name: 'All Products', href: '/shop' },
  ],
  Company: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Careers', href: '/careers' },
  ],
  Support: [
    { name: 'Shipping & Returns', href: '/shipping' },
    { name: 'Size Guide', href: '/size-guide' },
    { name: 'FAQ', href: '/faq' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
  ],
};

const socialLinks = [
  { name: 'Instagram', href: '/contact#social', icon: Instagram },
  { name: 'Facebook', href: '/contact#social', icon: Facebook },
  { name: 'Twitter', href: '/contact#social', icon: Twitter },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem('shaknown-newsletter') || '[]') as string[];
      if (!existing.includes(trimmed)) {
        localStorage.setItem('shaknown-newsletter', JSON.stringify([...existing, trimmed]));
      }
    } catch {
      // Ignore storage errors in restricted environments
    }

    setStatus('subscribed');
    setErrorMessage('');
    setEmail('');
  };

  return (
    <footer id="newsletter" className="bg-black text-white border-t border-white/10">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 lg:mb-24 pb-16 lg:pb-24 border-b border-white/10"
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-4xl font-display mb-4">
              Join Our Community
            </h2>
            <p className="text-gray-400 mb-8">
              Subscribe to receive updates on new arrivals, seasonal releases, and
              private showroom previews.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="flex gap-4 flex-col sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Enter your email"
                aria-label="Email address for newsletter"
                className="flex-1 bg-transparent border border-white/20 px-6 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="submit"
                className="bg-white text-black px-8 py-3 hover:bg-gray-200 transition-colors uppercase tracking-wider text-sm font-medium inline-flex items-center justify-center gap-2"
              >
                {status === 'subscribed' ? (
                  <>
                    <Check size={16} />
                    Subscribed
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
            </form>
            {status === 'error' && (
              <p className="mt-3 text-xs text-red-400">{errorMessage}</p>
            )}
            {status === 'subscribed' && (
              <p className="mt-3 text-xs text-emerald-400">
                Saved locally in preview mode — thank you for joining the Shaknown list.
              </p>
            )}
          </div>
        </motion.div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="text-2xl font-display tracking-wider mb-4 block"
            >
              SHAKNOWN
            </Link>
            <p className="text-sm text-gray-400 mb-6">
              Timeless elegance. Modern sophistication.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.name}
                >
                  <social.icon size={20} />
                </Link>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-medium tracking-widest uppercase mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Shaknown. All rights reserved.</p>
          <p>Crafted with precision and passion.</p>
        </div>
      </div>
    </footer>
  );
}
