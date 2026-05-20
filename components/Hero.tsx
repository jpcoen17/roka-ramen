'use client';

import { motion } from 'framer-motion';

const Steam = () => (
  <div className="steam-wrap" aria-hidden="true">
    <div className="steam-particle" />
    <div className="steam-particle" />
    <div className="steam-particle" />
  </div>
);

export default function Hero() {
  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToLocation = () => {
    document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background — deep navy gradient with ramen mood */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1630] via-[#1F2D6B]/90 to-[#111111]" />

      {/* Texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Warm bottom glow suggesting the bowl */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#A73333]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#EDE8DF]/5 rounded-full blur-[80px]" />

      {/* Gallery images as subtle bg panels */}
      <div className="absolute inset-0 flex opacity-10">
        <div
          className="flex-1 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/gallery-01.png)' }}
        />
        <div
          className="flex-1 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/gallery-04.png)' }}
        />
        <div
          className="flex-1 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/gallery-07.png)' }}
        />
      </div>
      <div className="absolute inset-0 bg-[#0D1630]/70" />

      {/* Steam above center */}
      <div className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-10 pointer-events-none">
        <Steam />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Japanese accent */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-block font-serif text-white/30 text-sm tracking-[0.4em] mb-8"
        >
          ロカ
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          className="font-display text-white leading-[1.05] mb-6"
          style={{ fontSize: 'clamp(3rem, 9vw, 7.5rem)' }}
        >
          Crafted Ramen.
          <br />
          <em className="text-[#EDE8DF]">Serious Flavor.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-white/55 font-body font-light max-w-xl mx-auto text-base lg:text-lg leading-relaxed mb-10"
        >
          Housemade ramen noodles, slow-crafted 8-hour broth, and carefully developed 24-hour tare — made with patience and precision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={scrollToMenu}
            className="group flex items-center gap-2 bg-[#1F2D6B] text-white text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:bg-white hover:text-[#1F2D6B] transition-all duration-300"
          >
            Explore Menu
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </button>
          <button
            onClick={scrollToLocation}
            className="flex items-center gap-2 border border-white/30 text-white/80 text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:border-white hover:text-white transition-all duration-300"
          >
            Visit Roka
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-14"
        >
          {[
            { value: '4.8★', label: '11.076 Reviews' },
            { value: 'Halal', label: 'Certified' },
            { value: 'No Pork', label: 'No Alcohol' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-white font-medium text-lg">{stat.value}</div>
              <div className="text-white/40 text-xs tracking-widest uppercase mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
