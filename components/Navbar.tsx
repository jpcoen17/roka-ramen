'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Craft', href: '#craft' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F6F4EF]/95 backdrop-blur-md shadow-sm border-b border-[#EDE8DF]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group"
            aria-label="Roka Ramen - Home"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#1F2D6B]/20 group-hover:ring-[#1F2D6B]/60 transition-all duration-300">
              <Image src="/images/logo.jpg" alt="Roka Ramen Logo" fill className="object-cover" />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-serif text-lg font-semibold tracking-wide transition-colors duration-500 ${
                  scrolled ? 'text-[#1F2D6B]' : 'text-white'
                }`}
              >
                ROKA
              </span>
              <span
                className={`text-[9px] tracking-[0.22em] uppercase transition-colors duration-500 ${
                  scrolled ? 'text-[#7E8794]' : 'text-white/60'
                }`}
              >
                ロカ Ramen
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`text-[0.8rem] font-body tracking-widest uppercase transition-colors duration-300 hover:opacity-60 ${
                  scrolled ? 'text-[#111111]' : 'text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/6285173038044"
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden lg:inline-flex items-center gap-2 text-[0.75rem] tracking-widest uppercase font-semibold px-5 py-2.5 border transition-all duration-300 ${
                scrolled
                  ? 'border-[#1F2D6B] text-[#1F2D6B] hover:bg-[#1F2D6B] hover:text-white'
                  : 'border-white text-white hover:bg-white hover:text-[#1F2D6B]'
              }`}
            >
              Visit Roka
            </a>
            <button
              onClick={() => setOpen(true)}
              className={`lg:hidden flex flex-col gap-1.5 w-7 h-6 justify-center transition-colors duration-300 ${
                scrolled ? 'text-[#111111]' : 'text-white'
              }`}
              aria-label="Open menu"
            >
              <span className="w-6 h-px bg-current block" />
              <span className="w-4 h-px bg-current block" />
              <span className="w-6 h-px bg-current block" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-[#111111]/60 backdrop-blur-sm"
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="fixed right-0 top-0 bottom-0 z-50 w-72 bg-[#1F2D6B] flex flex-col px-8 py-10"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between mb-14">
                <div className="flex items-center gap-3">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-white/30">
                    <Image src="/images/logo.jpg" alt="Roka" fill className="object-cover" />
                  </div>
                  <span className="font-serif text-white text-lg tracking-wider">ROKA</span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="text-white/60 hover:text-white transition-colors"
                  aria-label="Close menu"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col gap-2 flex-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    onClick={() => handleNav(link.href)}
                    className="text-left text-white/80 hover:text-white font-body text-2xl font-light py-3 border-b border-white/10 tracking-wide transition-colors duration-200"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>

              <a
                href="https://wa.me/6285173038044"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 text-center bg-white text-[#1F2D6B] text-sm font-semibold tracking-widest uppercase py-3.5 hover:bg-[#EDE8DF] transition-colors duration-200"
              >
                Visit Roka
              </a>

              <p className="mt-6 text-white/30 text-xs tracking-widest text-center">ロカ — Crafted with patience.</p>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
