'use client';

import { motion } from 'framer-motion';
import { useInView } from './useInView';

const sides = [
  {
    name: 'Gyoza',
    desc: 'Pan-fried Japanese dumplings with a crispy golden base and juicy filling.',
    price: 'Rp 19.091',
    type: 'Side',
    emoji: '🥟',
  },
  {
    name: 'Corn Ribs',
    desc: 'Seasoned corn ribs roasted to tender perfection. A Chef\'s Recommend.',
    price: 'Rp 16.364',
    type: 'Side',
    emoji: '🌽',
    badge: "Chef's Pick",
  },
  {
    name: 'Milk Purin',
    desc: 'Silky Japanese milk pudding with a delicate caramel finish.',
    price: 'Rp 13.637',
    type: 'Dessert',
    emoji: '🍮',
  },
  {
    name: 'Matcha Tiramisu',
    desc: 'Mascarpone, fresh cream, and matcha layered with ladyfinger biscuits for a light, earthy Japanese twist.',
    price: 'Rp 22.727',
    type: 'Dessert',
    emoji: '🍵',
    badge: 'New',
  },
  {
    name: 'Basque Burnt Cheesecake',
    desc: 'Creamy cheesecake with vanilla baked at high heat for a caramelized top and silky, custard-like center.',
    price: 'Rp 21.819',
    type: 'Dessert',
    emoji: '🧁',
    badge: 'New',
  },
];

const drinks = [
  { name: 'Cranberry Sunrise', price: 'Rp 17.273' },
  { name: 'Lychee Peach Berry', price: 'Rp 17.273' },
  { name: 'Peach Ocha', price: 'Rp 17.273' },
  { name: 'Cold Ocha Refill', price: 'Rp 8.182' },
  { name: 'HouseBlend Iced Tea', price: 'Rp 8.182' },
  { name: 'Mineral Water', price: 'Rp 8.182' },
];

export default function SidesDesserts() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="sides" className="py-28 bg-[#EDE8DF] overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-label block mb-4"
          >
            Sides & Desserts
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-[#111111] leading-tight"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}
          >
            Beyond the Bowl
          </motion.h2>
        </div>

        {/* Sides grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {sides.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 * i }}
              className="group bg-white border border-[#EDE8DF] p-7 hover:shadow-md hover:border-[#1F2D6B]/20 transition-all duration-400 relative"
            >
              {item.badge && (
                <span className="absolute top-5 right-5 text-[0.6rem] tracking-[0.2em] uppercase text-[#A73333] border border-[#A73333]/30 px-2 py-0.5">
                  {item.badge}
                </span>
              )}
              <div className="text-3xl mb-4">{item.emoji}</div>
              <div className="text-[0.6rem] tracking-[0.25em] uppercase text-[#7E8794] mb-1.5">{item.type}</div>
              <h3 className="font-display text-xl text-[#111111] mb-2.5">{item.name}</h3>
              <p className="text-sm text-[#7E8794] leading-relaxed mb-5">{item.desc}</p>
              <div className="font-serif text-[#1F2D6B] text-base">{item.price}</div>
            </motion.div>
          ))}
        </div>

        {/* Drinks */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="bg-[#1F2D6B] p-10 lg:p-12"
        >
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="lg:w-64">
              <p className="section-label text-white/40 block mb-3">Drinks</p>
              <h3 className="font-display text-white text-2xl">To Drink</h3>
              <p className="text-white/40 text-sm mt-2 leading-relaxed">Curated to complement your ramen experience.</p>
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {drinks.map((d, i) => (
                <motion.div
                  key={d.name}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.06 }}
                  className="flex items-center justify-between border-b border-white/10 pb-3"
                >
                  <span className="text-white/70 text-sm">{d.name}</span>
                  <span className="text-white/50 text-sm font-serif ml-4">{d.price}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
