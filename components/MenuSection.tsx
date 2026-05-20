'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from './useInView';

interface MenuItem {
  id: string;
  name: string;
  subtitle: string;
  desc: string;
  price: string;
  tags: string[];
  toppings: string[];
  spicy?: boolean;
  isNew?: boolean;
  soupless?: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: 'tori-shio',
    name: 'Classic Tori Shio',
    subtitle: 'Ramen Special',
    desc: 'Housemade ramen noodles in 8-hour creamy chicken broth with 24-hour shoyu tare. Clean, elegant, and deeply satisfying.',
    price: 'Rp 36.364',
    tags: ['8hr broth', '24hr tare', 'housemade noodles'],
    toppings: ['Tori Chashu', 'Ajitamago', 'Kikurage', 'Nori', 'Green Onion'],
    spicy: false,
  },
  {
    id: 'tori-mayu',
    name: 'Royal Tori Mayu Shio',
    subtitle: 'Ramen Special',
    desc: 'Elevated shio with fragrant black garlic oil swirled into our signature creamy chicken broth. Complex, aromatic, unforgettable.',
    price: 'Rp 37.273',
    tags: ['8hr broth', 'black garlic oil', '24hr tare'],
    toppings: ['Tori Chashu', 'Ajitamago', 'Kikurage', 'Nori', 'Green Onion'],
    spicy: false,
  },
  {
    id: 'kirin-shoyu',
    name: 'Kirin Shoyu',
    subtitle: 'Ramen Special',
    desc: 'A balanced creamy-shoyu blend from our 24-hour housemade tare. Corn-kissed richness in every spoonful.',
    price: 'Rp 33.637',
    tags: ['24hr tare', 'housemade noodles', 'creamy shoyu'],
    toppings: ['Tori Chashu', 'Ajitamago', 'Kikurage', 'Corn', 'Nori', 'Green Onion'],
    spicy: false,
  },
  {
    id: 'izumi-shoyu',
    name: 'Ultimate Izumi Shoyu',
    subtitle: 'Chef\'s Recommend',
    desc: 'The crown of our shoyu line — 8-hour chicken broth meets our finest 24-hour tare in perfect harmony.',
    price: 'Rp 37.273',
    tags: ['8hr broth', '24hr tare', "chef's choice"],
    toppings: ['Tori Chashu', 'Ajitamago', 'Kikurage', 'Corn', 'Nori', 'Green Onion'],
    spicy: false,
  },
  {
    id: 'samurai',
    name: 'Samurai Komakura',
    subtitle: 'New Menu',
    desc: 'Extra creamy broth with Roka\'s special 24-hour shoyu tare, crowned with slow-smoked beef shank. Bold and unapologetic.',
    price: 'Rp 41.819',
    tags: ['smoked beef', '24hr tare', 'new'],
    toppings: ['Smoked Beef Shank', 'Shiro Negi', 'Sesame', 'Spicy Tamtam'],
    isNew: true,
  },
  {
    id: 'tantanmen',
    name: 'Dragon Tantanmen',
    subtitle: 'Spicy Special',
    desc: 'Thin housemade noodles in a rich, spicy broth. Shoyu tare meets Roka\'s spicy tamtam for a fiery, layered bowl.',
    price: 'Rp 27.273',
    tags: ['spicy tamtam', 'thin noodles', 'shoyu tare'],
    toppings: ['Ajitama', 'Spicy Tamtam', 'Shredded Nori', 'Sesame', 'Green Onion'],
    spicy: true,
  },
  {
    id: 'abura-soba',
    name: 'Abura Soba',
    subtitle: 'New · Soupless',
    desc: 'Soupless ramen with housemade noodles tossed in special tare and fragrant aroma oil. Pure, concentrated noodle craft.',
    price: 'Rp 33.637',
    tags: ['soupless', 'aroma oil', 'new'],
    toppings: ['Tori Chashu', 'Shredded Nori', 'Kikurage', 'Sesame', 'Lime', 'Green Onion'],
    isNew: true,
    soupless: true,
  },
  {
    id: 'mazesoba',
    name: 'Mazesoba',
    subtitle: 'Special · Soupless',
    desc: 'A dry ramen experience — housemade noodles mixed with special tare and aroma oil for intense, undiluted flavor.',
    price: 'Rp 40.000',
    tags: ['soupless', 'special tare', 'dry style'],
    toppings: ['Tori Chashu', 'Shredded Nori', 'Ajitamago', 'Kikurage', 'Sesame', 'Lime'],
    soupless: true,
  },
];

function FlipCard({ item, index, inView }: { item: MenuItem; index: number; inView: boolean }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.05 * index }}
      className="perspective-1000"
      style={{ perspective: '1000px' }}
    >
      <div
        className={`flip-card cursor-pointer h-[420px] ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped(!flipped)}
        onKeyDown={(e) => e.key === 'Enter' && setFlipped(!flipped)}
        tabIndex={0}
        role="button"
        aria-label={`${item.name} — click to see details`}
      >
        <div className="flip-card-inner">
          {/* FRONT */}
          <div className="flip-card-front bg-[#1F2D6B] flex flex-col justify-between p-8 relative overflow-hidden">
            {/* Texture */}
            <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

            {/* Number */}
            <div className="font-serif text-white/8 text-[8rem] font-bold leading-none absolute -bottom-6 -right-3 select-none">
              {String(index + 1).padStart(2, '0')}
            </div>

            <div className="relative z-10">
              {item.isNew && (
                <span className="inline-block text-[#A73333] text-[0.65rem] tracking-[0.25em] uppercase bg-white/10 px-2.5 py-1 mb-4">New Menu</span>
              )}
              {item.spicy && (
                <span className="inline-block text-[#A73333] text-[0.65rem] tracking-[0.25em] uppercase bg-white/10 px-2.5 py-1 mb-4">Spicy</span>
              )}
              {item.soupless && !item.isNew && (
                <span className="inline-block text-[#EDE8DF]/60 text-[0.65rem] tracking-[0.25em] uppercase bg-white/10 px-2.5 py-1 mb-4">Soupless</span>
              )}
            </div>

            <div className="relative z-10 mt-auto">
              <p className="text-white/40 text-[0.65rem] tracking-[0.25em] uppercase mb-2">{item.subtitle}</p>
              <h3 className="font-display text-white text-2xl leading-tight mb-3">{item.name}</h3>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {item.tags.map((t) => (
                  <span key={t} className="text-[0.6rem] text-white/50 border border-white/15 px-2 py-0.5 tracking-wide">{t}</span>
                ))}
              </div>
              <div className="flex items-end justify-between">
                <span className="font-serif text-[#EDE8DF] text-lg">{item.price}</span>
                <span className="text-white/30 text-xs">Tap to flip →</span>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div className="flip-card-back bg-[#EDE8DF] flex flex-col justify-between p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#A73333]" />

            <div>
              <p className="text-[#7E8794] text-[0.65rem] tracking-[0.25em] uppercase mb-2">{item.subtitle}</p>
              <h3 className="font-display text-[#1F2D6B] text-xl leading-tight mb-4">{item.name}</h3>
              <p className="font-body text-[#111111]/70 text-sm leading-relaxed mb-6">{item.desc}</p>

              <div>
                <p className="text-[0.65rem] tracking-[0.2em] uppercase text-[#7E8794] mb-2">Toppings</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.toppings.map((t) => (
                    <span key={t} className="text-[0.65rem] bg-[#1F2D6B]/8 text-[#1F2D6B] px-2 py-0.5 border border-[#1F2D6B]/15">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-end justify-between mt-4">
              <div>
                <p className="text-[0.6rem] text-[#7E8794] tracking-wider">From</p>
                <span className="font-serif text-[#1F2D6B] text-lg">{item.price}</span>
              </div>
              <span className="text-[#7E8794] text-xs">← Tap to flip back</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function MenuSection() {
  const { ref, inView } = useInView(0.05);

  return (
    <section id="menu" className="py-28 bg-[#F6F4EF]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="section-label block mb-4"
            >
              Signature Ramen
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-[#111111] leading-tight"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
            >
              Our Bowls
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[#7E8794] text-sm max-w-xs lg:text-right leading-relaxed"
          >
            Tap any card to discover the story behind each bowl.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {menuItems.map((item, i) => (
            <FlipCard key={item.id} item={item} index={i} inView={inView} />
          ))}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-[#7E8794] text-sm">
            All ramen available in Regular, Special, and Special Tam-Tam variants. Prices from Rp 28.000 – 50.000.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
