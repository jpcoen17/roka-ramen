'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from './useInView';

const ramenOptions = [
  { id: 'tori-shio', name: 'Classic Tori Shio', price: 36364 },
  { id: 'tori-mayu', name: 'Royal Tori Mayu Shio', price: 37273 },
  { id: 'kirin-shoyu', name: 'Kirin Shoyu', price: 33637 },
  { id: 'izumi-shoyu', name: 'Ultimate Izumi Shoyu', price: 37273 },
  { id: 'samurai', name: 'Samurai Komakura', price: 41819 },
  { id: 'tantanmen', name: 'Dragon Tantanmen', price: 27273 },
  { id: 'abura-soba', name: 'Abura Soba', price: 33637 },
  { id: 'mazesoba', name: 'Mazesoba', price: 40000 },
];

const noodleTextures = ['Firm', 'Normal', 'Soft'];
const spicyLevels = [
  { label: 'None', add: 0 },
  { label: 'Mild', add: 0 },
  { label: 'Hot', add: 3636 },
  { label: 'Extra Hot', add: 5455 },
];

const extraToppings = [
  { id: 'ajitama', name: 'Ajitama', price: 8182 },
  { id: 'nori', name: 'Nori', price: 1818 },
  { id: 'tamtam', name: 'Tam-Tam', price: 6364 },
  { id: 'corn', name: 'Corn', price: 4000 },
  { id: 'extra-noodle', name: 'Extra Noodle', price: 2727 },
  { id: 'gyoza', name: 'Gyoza', price: 19091 },
];

function formatRp(n: number) {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

const steps = ['Ramen', 'Texture', 'Spice', 'Extras'];

export default function BuildBowl() {
  const { ref, inView } = useInView(0.1);
  const [step, setStep] = useState(0);
  const [ramen, setRamen] = useState('');
  const [texture, setTexture] = useState('Normal');
  const [spice, setSpice] = useState('None');
  const [extras, setExtras] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const ramenObj = ramenOptions.find((r) => r.id === ramen);
  const spiceObj = spicyLevels.find((s) => s.label === spice)!;
  const extrasTotal = extras.reduce((sum, id) => {
    const t = extraToppings.find((e) => e.id === id);
    return sum + (t?.price ?? 0);
  }, 0);
  const total = (ramenObj?.price ?? 0) + (spiceObj?.add ?? 0) + extrasTotal;

  const toggleExtra = (id: string) => {
    setExtras((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const reset = () => {
    setStep(0); setRamen(''); setTexture('Normal'); setSpice('None'); setExtras([]); setDone(false);
  };

  return (
    <section id="build" className="py-28 bg-[#111111] overflow-hidden" ref={ref}>
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-label text-[#7E8794] block mb-4"
          >
            Craft Your Experience
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-white leading-tight"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}
          >
            Build Your Bowl
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-[#7E8794] mt-4 text-sm max-w-md mx-auto"
          >
            Design your perfect ramen — from broth to toppings.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25 }}
          className="bg-[#1a1a1a] border border-white/8"
        >
          {/* Step indicator */}
          {!done && (
            <div className="flex border-b border-white/8">
              {steps.map((s, i) => (
                <button
                  key={s}
                  onClick={() => i < step || (i === 0) ? setStep(i) : undefined}
                  className={`flex-1 py-4 text-xs tracking-widest uppercase transition-colors duration-200 ${
                    i === step
                      ? 'text-white border-b-2 border-[#A73333]'
                      : i < step
                      ? 'text-[#7E8794] cursor-pointer hover:text-white'
                      : 'text-[#7E8794]/30 cursor-default'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="p-8 lg:p-12 min-h-[360px] flex flex-col">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center text-center gap-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[#1F2D6B]/40 flex items-center justify-center">
                    <span className="text-2xl">🍜</span>
                  </div>
                  <div>
                    <p className="font-serif text-white/40 text-xs tracking-widest uppercase mb-2">Your Bowl</p>
                    <h3 className="font-display text-white text-2xl mb-1">{ramenObj?.name}</h3>
                    <p className="text-[#7E8794] text-sm">
                      {texture} noodles · {spice}{spiceObj.add > 0 ? ` (+${formatRp(spiceObj.add)})` : ''}
                    </p>
                    {extras.length > 0 && (
                      <p className="text-[#7E8794] text-sm mt-1">
                        + {extras.map((id) => extraToppings.find((e) => e.id === id)?.name).join(', ')}
                      </p>
                    )}
                  </div>
                  <div className="border-t border-white/8 pt-6 w-full max-w-xs text-center">
                    <p className="text-[#7E8794] text-xs uppercase tracking-widest mb-1">Estimated Total</p>
                    <p className="font-display text-[#EDE8DF] text-3xl">{formatRp(total)}</p>
                  </div>
                  <div className="flex gap-4">
                    <a
                      href="https://wa.me/6285173038044"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#1F2D6B] text-white text-sm font-semibold tracking-widest uppercase px-8 py-3.5 hover:bg-[#2a3d8f] transition-colors duration-200"
                    >
                      Order via WhatsApp
                    </a>
                    <button
                      onClick={reset}
                      className="border border-white/20 text-white/50 text-sm tracking-widest uppercase px-6 py-3.5 hover:text-white hover:border-white/40 transition-colors duration-200"
                    >
                      Reset
                    </button>
                  </div>
                </motion.div>
              ) : step === 0 ? (
                <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  <p className="font-display text-white text-xl mb-6">Choose your ramen</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ramenOptions.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => { setRamen(r.id); setStep(1); }}
                        className={`text-left px-5 py-4 border transition-all duration-200 ${
                          ramen === r.id
                            ? 'border-[#1F2D6B] bg-[#1F2D6B]/20 text-white'
                            : 'border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <div className="font-body text-sm font-medium">{r.name}</div>
                        <div className="text-xs text-[#7E8794] mt-0.5">{formatRp(r.price)}</div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : step === 1 ? (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  <p className="font-display text-white text-xl mb-6">Noodle texture</p>
                  <div className="flex gap-4">
                    {noodleTextures.map((t) => (
                      <button
                        key={t}
                        onClick={() => { setTexture(t); setStep(2); }}
                        className={`flex-1 py-6 border text-sm font-semibold tracking-widest uppercase transition-all duration-200 ${
                          texture === t
                            ? 'border-[#1F2D6B] bg-[#1F2D6B]/20 text-white'
                            : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : step === 2 ? (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  <p className="font-display text-white text-xl mb-6">Spice level</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {spicyLevels.map((s) => (
                      <button
                        key={s.label}
                        onClick={() => { setSpice(s.label); setStep(3); }}
                        className={`py-6 border text-sm font-semibold tracking-widest uppercase transition-all duration-200 ${
                          spice === s.label
                            ? 'border-[#A73333] bg-[#A73333]/15 text-white'
                            : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <div>{s.label}</div>
                        {s.add > 0 && <div className="text-[0.6rem] text-[#A73333] mt-1">+{formatRp(s.add)}</div>}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="flex flex-col flex-1">
                  <p className="font-display text-white text-xl mb-6">Extra toppings <span className="text-[#7E8794] font-body text-base font-normal">(optional)</span></p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                    {extraToppings.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => toggleExtra(t.id)}
                        className={`px-4 py-3.5 border text-left transition-all duration-200 ${
                          extras.includes(t.id)
                            ? 'border-[#1F2D6B] bg-[#1F2D6B]/20 text-white'
                            : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <div className="text-sm font-medium">{t.name}</div>
                        <div className="text-xs text-[#7E8794] mt-0.5">+{formatRp(t.price)}</div>
                      </button>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/8">
                    <div>
                      <p className="text-[#7E8794] text-xs uppercase tracking-widest">Estimated Total</p>
                      <p className="font-display text-white text-2xl mt-0.5">{formatRp(total)}</p>
                    </div>
                    <button
                      onClick={() => setDone(true)}
                      className="bg-[#1F2D6B] text-white text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:bg-[#2a3d8f] transition-colors duration-200"
                    >
                      Complete Bowl →
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
