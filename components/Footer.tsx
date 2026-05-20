'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#111111] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pb-16 border-b border-white/8">
          {/* Brand */}
          <div>
            <button onClick={scrollTop} className="flex items-center gap-3 group mb-6">
              <div className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-white/20 group-hover:ring-white/50 transition-all duration-300">
                <Image src="/images/logo.jpg" alt="Roka Ramen" fill className="object-cover" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-white text-lg tracking-wide">ROKA</span>
                <span className="text-white/30 text-[9px] tracking-[0.25em] uppercase">ロカ Ramen</span>
              </div>
            </button>
            <p className="font-body text-white/40 text-sm leading-relaxed max-w-xs">
              Modern Japanese ramen craft house in Yogyakarta. Halal certified. Housemade noodles, slow-crafted broth.
            </p>
            <p className="font-serif text-white/20 text-sm mt-5 italic">
              "Crafted with patience. Served with intention."
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[#7E8794] mb-5">Navigate</p>
              <ul className="space-y-3">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About', href: '#about' },
                  { label: 'Menu', href: '#menu' },
                  { label: 'Craft', href: '#craft' },
                  { label: 'Gallery', href: '#gallery' },
                  { label: 'Location', href: '#location' },
                ].map((l) => (
                  <li key={l.href}>
                    <button
                      onClick={() => document.querySelector(l.href)?.scrollIntoView({ behavior: 'smooth' })}
                      className="text-white/50 hover:text-white text-sm transition-colors duration-200"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[#7E8794] mb-5">Connect</p>
              <ul className="space-y-3">
                <li>
                  <a href="https://www.instagram.com/roka.id/" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/6285173038044" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="https://www.google.com/maps?q=Roka+Ramen+Yogyakarta" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                    Google Maps
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Hours quick */}
          <div>
            <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[#7E8794] mb-5">Hours</p>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Sen – Kam</span>
                <span className="font-serif text-white/60">10.00 – 21.30</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Jum – Ming</span>
                <span className="font-serif text-white/60">10.00 – 22.00</span>
              </div>
            </div>
            <div className="border border-white/8 p-4">
              <p className="text-white/30 text-xs leading-relaxed">Jl. Sidokabul No.8, Sorosutan, Kec. Umbulharjo, Yogyakarta 55182</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-white/20 text-xs tracking-widest">
            © {new Date().getFullYear()} Roka Ramen · Yogyakarta
          </p>
          <p className="font-serif text-white/15 text-xs italic">
            一杯にこだわる — Dedicated to every bowl.
          </p>
          <button
            onClick={scrollTop}
            className="text-white/30 hover:text-white text-xs tracking-widest uppercase transition-colors duration-200 flex items-center gap-1.5"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
