'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Check, Instagram, Facebook, Twitter } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Client Services');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'sent'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorMsg('Please fill out your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setErrorMsg('Please provide a valid email address.');
      return;
    }
    setStatus('sent');
    setErrorMsg('');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-4">
            Atelier Concierge
          </p>
          <h1 className="text-5xl lg:text-6xl font-display text-white mb-4">
            Contact Us
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Private appointments, sizing consultations, and client services. Our
            atelier team responds within one business day.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-zinc-950 border border-white/10 p-8 space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs uppercase tracking-widest text-gray-400 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-black border border-white/20 px-4 py-3 text-white text-sm focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs uppercase tracking-widest text-gray-400 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-black border border-white/20 px-4 py-3 text-white text-sm focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs uppercase tracking-widest text-gray-400 mb-2"
                >
                  Inquiry Type
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-black border border-white/20 px-4 py-3 text-white text-sm focus:outline-none focus:border-white"
                >
                  <option value="Client Services">Client Services</option>
                  <option value="Private Showroom">Private Showroom</option>
                  <option value="Orders & Shipping">Orders &amp; Shipping</option>
                  <option value="Press & Partnerships">Press &amp; Partnerships</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs uppercase tracking-widest text-gray-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can our atelier assist you?"
                  className="w-full bg-black border border-white/20 px-4 py-3 text-white text-sm focus:outline-none focus:border-white resize-none"
                />
              </div>

              {status === 'error' && (
                <p className="text-xs text-red-400">{errorMsg}</p>
              )}
              {status === 'sent' && (
                <p className="text-xs text-emerald-400 flex items-center gap-2">
                  <Check size={14} /> Message received in preview mode. Thank you for reaching out.
                </p>
              )}

              <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                Send Inquiry
              </Button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="border border-white/10 p-6 bg-zinc-950 space-y-5">
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-white/60 mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-sm uppercase tracking-widest text-white mb-1">
                    Flagship Showroom
                  </h2>
                  <p className="text-sm text-gray-400">
                    142 Mercer Street, SoHo, New York, NY 10012
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail size={18} className="text-white/60 mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-sm uppercase tracking-widest text-white mb-1">
                    Concierge Email
                  </h2>
                  <p className="text-sm text-gray-400">concierge@shaknown.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock size={18} className="text-white/60 mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-sm uppercase tracking-widest text-white mb-1">
                    Atelier Hours
                  </h2>
                  <p className="text-sm text-gray-400">Mon – Sat: 10:00 – 19:00 EST</p>
                </div>
              </div>
            </div>

            <div id="social" className="border border-white/10 p-6 bg-zinc-950">
              <h2 className="text-sm uppercase tracking-widest text-white mb-4">
                Social Channels
              </h2>
              <p className="text-sm text-gray-400 mb-5">
                Follow Shaknown for runway lookbooks, fabric studies, and seasonal drops.
              </p>
              <div className="flex flex-col gap-3 text-sm">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
                >
                  <Instagram size={16} /> @shaknown.atelier
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
                >
                  <Facebook size={16} /> Shaknown Official
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
                >
                  <Twitter size={16} /> @shaknown
                </a>
              </div>
            </div>

            <Link
              href="/faq"
              className="block border border-white/10 p-6 hover:border-white/30 transition-colors"
            >
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">
                Quick Answers
              </p>
              <p className="text-white text-sm">Visit our Frequently Asked Questions →</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
