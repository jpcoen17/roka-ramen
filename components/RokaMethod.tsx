'use client';

import { motion } from 'framer-motion';
import { useInView } from './useInView';

const methods = [
  {
    num: '01',
    title: '8-Hour Broth',
    jp: '八時間のスープ',
    desc: 'Slow-simmered creamy broth for layered, complex flavor depth. Patience is the ingredient.',
  },
  {
    num: '02',
    title: '24-Hour Tare',
    jp: '二十四時間のタレ',
    desc: 'Carefully crafted seasoning base developed overnight for exceptional complexity.',
  },
  {
    num: '03',
    title: 'Housemade Noodles',
    jp: '自家製麺',
    desc: 'Freshly crafted noodles designed for ideal bite, texture, and broth absorption.',
  },
  {
    num: '04',
    title: 'Your Bowl',
    jp: 'あなたの一杯',
    desc: 'Choose noodle texture, spice level, toppings, and extras. Your ramen, your way.',
  },
];

export default function RokaMethod() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="craft" className="py-28 bg-[#F6F4EF] overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-20 max-w-2xl">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label block mb-4"
          >
            Our Philosophy
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-[#111111] leading-tight"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
          >
            The Roka Method
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ transformOrigin: 'left' }}
            className="mt-5 h-px w-20 bg-[#A73333]"
          />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {methods.map((m, i) => (
            <motion.div
              key={m.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.15 + i * 0.1 }}
              className="group relative bg-white border border-[#EDE8DF] p-8 hover:border-[#1F2D6B]/30 hover:shadow-lg transition-all duration-400"
            >
              {/* Number */}
              <div className="font-serif text-[3.5rem] font-light text-[#EDE8DF] leading-none mb-6 group-hover:text-[#1F2D6B]/10 transition-colors duration-500">
                {m.num}
              </div>

              {/* Red accent line */}
              <div className="w-8 h-0.5 bg-[#A73333] mb-5 group-hover:w-14 transition-all duration-400" />

              <h3 className="font-display text-xl text-[#111111] mb-1">{m.title}</h3>
              <p className="font-serif text-[#7E8794] text-[0.7rem] tracking-wider mb-4">{m.jp}</p>
              <p className="font-body text-[#7E8794] text-sm leading-relaxed">{m.desc}</p>

              {/* Hover corner accent */}
              <div className="absolute top-0 right-0 w-0 h-0 border-l-[24px] border-l-transparent border-t-[24px] border-t-[#1F2D6B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Bottom strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-20 flex flex-col md:flex-row items-start md:items-center gap-6 justify-between border-t border-[#EDE8DF] pt-10"
        >
          <div>
            <p className="font-serif text-[#1F2D6B] text-lg">一杯にこだわる</p>
            <p className="text-[#7E8794] text-sm mt-1">Dedicated to every bowl.</p>
          </div>
          <div className="flex items-center gap-8">
            {['No Pork', 'No Alcohol', 'Halal Certified'].map((tag) => (
              <span key={tag} className="text-[0.7rem] tracking-[0.2em] uppercase text-[#7E8794] border border-[#EDE8DF] px-3 py-1.5">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
