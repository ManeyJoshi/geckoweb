import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  return (
    <section className="relative z-20 w-full py-16 sm:py-22 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-[1000px] mx-auto text-center">
        <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-[#47A24A] uppercase">
          07 // CLIENT TESTIMONIALS
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2 mb-10">
          What Our <span className="font-editorial italic font-normal text-[#47A24A]">Clients Say</span>
        </h2>

        <div className="surface-card rounded-3xl p-7 sm:p-12">
          <div className="flex justify-center gap-1 text-[#47A24A] mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <blockquote className="font-editorial italic text-2xl sm:text-3xl md:text-[34px] leading-snug text-neutral-900 dark:text-white mb-8">
                “ {current.quote} ”
              </blockquote>

              <div className="flex items-center justify-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white border border-black/10 p-1.5 flex items-center justify-center shrink-0">
                  <img src={current.avatar} alt={current.name} className="w-full h-full object-contain" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-base">{current.name}</div>
                  <div className="font-mono-tech text-[10.5px] font-bold tracking-wider text-[#47A24A] uppercase">
                    {current.role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Clickable Partner Strip */}
          <div className="mt-9 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-center gap-2.5">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                  idx === index
                    ? 'bg-[#47A24A] text-white border-[#47A24A]'
                    : 'bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 border-transparent hover:border-[#47A24A]/50'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
