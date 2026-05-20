'use client';

import { motion } from 'framer-motion';
import { useInView } from './useInView';

const reviews = [
  {
    name: 'Aliya R.',
    role: 'Food Blogger · Jogja',
    text: 'The 8-hour broth at Roka is unlike anything else in Yogyakarta. Every sip feels intentional. This is what serious ramen looks like.',
    rating: 5,
  },
  {
    name: 'Bintang H.',
    role: 'Regular Customer',
    text: 'I\'ve tried ramen across Japan and across Indonesia. Roka Ramen sits at the top of my list. The Samurai Komakura changed my perspective entirely.',
    rating: 5,
  },
  {
    name: 'Citra D.',
    role: 'Yogyakarta Local',
    text: 'Halal, premium, and insanely good. The housemade noodles have this texture that I haven\'t found anywhere else. My go-to spot, always.',
    rating: 5,
  },
  {
    name: 'Farhan M.',
    role: 'Food Critic',
    text: 'Roka doesn\'t try to be fancy — it just executes at a level most ramen places in this country haven\'t reached. 4.8 stars is well deserved.',
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-[#A73333]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="about" className="py-28 bg-[#F6F4EF]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="section-label block mb-4"
            >
              What People Say
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-display text-[#111111] leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}
            >
              4.8 Stars.
              <br />
              <em>11,076 Reviews.</em>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-[#7E8794] text-sm max-w-xs lg:text-right leading-relaxed"
          >
            Google Maps · Yogyakarta
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 + i * 0.1 }}
              className="bg-white border border-[#EDE8DF] p-8 lg:p-10 hover:border-[#1F2D6B]/20 transition-colors duration-300"
            >
              <Stars count={r.rating} />
              <p className="font-body text-[#111111]/80 text-base leading-relaxed mt-5 mb-6 italic">
                "{r.text}"
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-[#EDE8DF]">
                <div className="w-8 h-8 rounded-full bg-[#1F2D6B]/10 flex items-center justify-center">
                  <span className="text-[#1F2D6B] font-serif font-bold text-sm">{r.name[0]}</span>
                </div>
                <div>
                  <p className="font-body font-semibold text-sm text-[#111111]">{r.name}</p>
                  <p className="text-[#7E8794] text-xs mt-0.5">{r.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Marquee strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 overflow-hidden border-y border-[#EDE8DF] py-4"
        >
          <div className="marquee-inner flex items-center gap-10 whitespace-nowrap" style={{ width: 'max-content' }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="flex items-center gap-8 text-sm text-[#7E8794] tracking-widest uppercase">
                <span>Housemade Noodles</span>
                <span className="text-[#A73333]">·</span>
                <span>8-Hour Broth</span>
                <span className="text-[#A73333]">·</span>
                <span>24-Hour Tare</span>
                <span className="text-[#A73333]">·</span>
                <span>Halal Certified</span>
                <span className="text-[#A73333]">·</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
