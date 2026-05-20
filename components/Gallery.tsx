'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useInView } from './useInView';

// All 11 gallery images
const galleryImages = [
  { src: '/images/gallery-01.png', span: 'col-span-2 row-span-1', alt: 'Roka Ramen interior atmosphere' },
  { src: '/images/gallery-02.png', span: 'col-span-1 row-span-2', alt: 'Roka Ramen ramen bowl close-up' },
  { src: '/images/gallery-03.png', span: 'col-span-1 row-span-1', alt: 'Roka Ramen noodles crafting' },
  { src: '/images/gallery-04.png', span: 'col-span-1 row-span-1', alt: 'Roka Ramen signature bowl' },
  { src: '/images/gallery-05.png', span: 'col-span-1 row-span-1', alt: 'Roka Ramen broth preparation' },
  { src: '/images/gallery-06.png', span: 'col-span-2 row-span-1', alt: 'Roka Ramen dining ambiance' },
  { src: '/images/gallery-07.png', span: 'col-span-1 row-span-1', alt: 'Roka Ramen toppings detail' },
  { src: '/images/gallery-08.png', span: 'col-span-1 row-span-2', alt: 'Roka Ramen special bowl' },
  { src: '/images/gallery-09.png', span: 'col-span-1 row-span-1', alt: 'Roka Ramen restaurant front' },
  { src: '/images/gallery-10.png', span: 'col-span-1 row-span-1', alt: 'Roka Ramen team at work' },
  { src: '/images/gallery-11.png', span: 'col-span-1 row-span-1', alt: 'Roka Ramen happy customers' },
];

export default function Gallery() {
  const { ref, inView } = useInView(0.05);

  return (
    <section id="gallery" className="py-28 bg-[#111111] overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="section-label text-[#7E8794] block mb-4"
            >
              Atmosphere
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-display text-white leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}
            >
              Inside Roka
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-right"
          >
            <p className="font-serif text-white/30 text-lg">一杯にこだわる</p>
            <p className="text-[#7E8794] text-sm mt-1">Dedicated to every bowl.</p>
          </motion.div>
        </div>

        {/* Masonry-style grid — desktop */}
        <div className="hidden lg:grid grid-cols-4 grid-rows-3 gap-3 h-[620px]">
          {galleryImages.slice(0, 9).map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.65, delay: 0.05 * i }}
              className={`relative overflow-hidden group ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1280px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-[#1F2D6B]/0 group-hover:bg-[#1F2D6B]/25 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Mobile grid */}
        <div className="lg:hidden grid grid-cols-2 gap-3">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.04 * i }}
              className="relative overflow-hidden aspect-square"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="50vw"
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/8 pt-10"
        >
          <div className="text-center sm:text-left">
            <p className="font-serif text-white/20 text-2xl">"一杯にこだわる"</p>
            <p className="text-[#7E8794] text-sm mt-2">Dedicated to every bowl.</p>
          </div>
          <a
            href="https://www.instagram.com/roka.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/50 hover:text-white text-sm tracking-widest uppercase transition-colors duration-200 border border-white/15 px-6 py-3 hover:border-white/40"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            @roka.id
          </a>
        </motion.div>
      </div>
    </section>
  );
}
