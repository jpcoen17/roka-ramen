'use client';

import { motion } from 'framer-motion';
import { useInView } from './useInView';

const hours = [
  { day: 'Senin – Kamis', time: '10.00 – 21.30' },
  { day: 'Jum\'at – Minggu', time: '10.00 – 22.00' },
];

export default function Location() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="location" className="py-28 bg-[#EDE8DF]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-label block mb-4"
          >
            Find Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-[#111111] leading-tight"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}
          >
            Visit Roka
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="space-y-10"
          >
            {/* Address */}
            <div>
              <p className="section-label block mb-3">Address</p>
              <address className="font-body not-italic text-[#111111] leading-relaxed">
                Jl. Sidokabul No.8, Sorosutan<br />
                Kec. Umbulharjo, Kota Yogyakarta<br />
                Daerah Istimewa Yogyakarta 55182
              </address>
              <a
                href="https://www.google.com/maps?q=Roka,+Jl.+Sidokabul+No.8,+Sorosutan,+Kec.+Umbulharjo,+Kota+Yogyakarta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 text-[#1F2D6B] text-sm underline underline-offset-4 hover:text-[#A73333] transition-colors duration-200"
              >
                Open in Maps →
              </a>
            </div>

            {/* Hours */}
            <div>
              <p className="section-label block mb-4">Opening Hours</p>
              <div className="space-y-3">
                {hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between border-b border-[#111111]/10 pb-3 last:border-0">
                    <span className="font-body text-[#111111]/70 text-sm">{h.day}</span>
                    <span className="font-serif text-[#1F2D6B] font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
              <p className="text-[#7E8794] text-xs mt-4">❌ Tidak bisa Reservasi</p>
            </div>

            {/* Info tags */}
            <div className="flex flex-wrap gap-3">
              {['No Pork', 'No Alcohol', 'No Meltique', 'Halal Certified'].map((t) => (
                <span key={t} className="text-[0.65rem] tracking-[0.2em] uppercase border border-[#111111]/20 px-3 py-1.5 text-[#7E8794]">
                  {t}
                </span>
              ))}
            </div>

            {/* Price */}
            <div>
              <p className="section-label block mb-2">Price Range</p>
              <p className="font-display text-[#1F2D6B] text-2xl">Rp 25.000 – 50.000</p>
              <p className="text-[#7E8794] text-xs mt-1">per person · dilaporkan oleh 5.170 orang</p>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/6285173038044"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#1F2D6B] text-white text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:bg-[#111111] transition-colors duration-200"
              >
                WhatsApp Us
              </a>
              <a
                href="https://www.instagram.com/roka.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#1F2D6B] text-[#1F2D6B] text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:bg-[#1F2D6B] hover:text-white transition-all duration-200"
              >
                @roka.id
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -top-3 -left-3 w-full h-full border border-[#1F2D6B]/20 pointer-events-none z-0" />
            <div className="relative z-10 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.0!2d110.3965!3d-7.8278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a57abcd7c5cdf%3A0xfe23f5b4da068976!2sRoka%20Ramen!5e0!3m2!1sen!2sid!4v1716000000000!5m2!1sen!2sid"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Roka Ramen Location on Google Maps"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
