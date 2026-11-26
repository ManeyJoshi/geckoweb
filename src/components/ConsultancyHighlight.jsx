import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Play, Pause, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { CONSULTANCY_FLYERS, SITE_INFO } from '../data/siteData';

const HIGHLIGHTS = [
  { metric: '15 / mo', title: '15 custom designs', desc: 'Monthly creative support.' },
  { metric: '100% Brand', title: 'Your brand, consistently', desc: 'Aligned colours, typography and logo styling.' },
  { metric: 'Post + Story', title: 'Post + story formats', desc: 'Story adaptations where required.' },
  { metric: '2 Rounds', title: 'Up to 2 revision rounds', desc: 'Per design.' },
];

export default function ConsultancyHighlight() {
  const [reelIndex, setReelIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const activeFlyer = CONSULTANCY_FLYERS[reelIndex];
  const nextFlyer = CONSULTANCY_FLYERS[(reelIndex + 1) % CONSULTANCY_FLYERS.length];
  const prevFlyer =
    CONSULTANCY_FLYERS[(reelIndex - 1 + CONSULTANCY_FLYERS.length) % CONSULTANCY_FLYERS.length];

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setReelIndex((i) => (i + 1) % CONSULTANCY_FLYERS.length);
    }, 3400);
    return () => clearInterval(id);
  }, [isPlaying]);

  const whatsappText = encodeURIComponent(
    "Hi Gecko Works! I'm interested in the Consultancy Creative Package (Growth Creative Plan - NPR 12,999/month, inclusive of VAT) for our education consultancy. Let's discuss our 15 monthly designs."
  );

  return (
    <section className="relative z-20 w-full py-16 sm:py-22 px-4 sm:px-6 bg-[#EBF1EB] dark:bg-[#0B0F0C] border-y border-black/10 dark:border-white/10 overflow-hidden">
      <div className="max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-[#47A24A] uppercase">
            04 // CONSULTANCY CREATIVE PACKAGE
          </span>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.06] mt-2 mb-4">
            Your dedicated{' '}
            <span className="font-editorial italic font-normal text-[#47A24A]">
              creative design
            </span>{' '}
            team.
          </h2>

          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-xl mb-5">
            Professional, brand-consistent social media creatives for education consultancies without hiring a full-time designer.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-[#111311] border border-[#47A24A]/30 text-[#111311] dark:text-white text-xs font-bold mb-6 shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-[#47A24A] shrink-0" />
            <span>15 custom designs per month · NPR 12,999, inclusive of VAT</span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-7">
            {HIGHLIGHTS.map((h) => (
              <div key={h.metric} className="surface-card rounded-xl p-4">
                <div className="font-display text-lg font-extrabold text-[#47A24A]">{h.metric}</div>
                <div className="text-xs font-bold mt-0.5">{h.title}</div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">{h.desc}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/${SITE_INFO.whatsappPhone}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#47A24A] hover:bg-[#3d953f] text-white font-bold text-xs tracking-wider uppercase shadow-sm transition-all"
            >
              <span>Discuss Your Consultancy</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              to="/consultancy-creative-package"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white dark:bg-[#0E110F] border border-black/15 dark:border-white/15 hover:border-[#47A24A] font-bold text-xs tracking-wider uppercase transition-all"
            >
              <span>Explore Our Creative Work</span>
            </Link>
          </div>
        </div>

        {/* Right: Interactive Layered Card Fan */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative w-full max-w-[340px] h-[420px] flex items-center justify-center">
            {/* Back Left Card */}
            <div className="absolute left-0 top-6 w-[220px] aspect-[4/5] rounded-2xl overflow-hidden border border-black/15 dark:border-white/15 opacity-55 -rotate-6 scale-90 shadow-lg pointer-events-none">
              <img src={prevFlyer.image} alt="" className="w-full h-full object-cover" />
            </div>

            {/* Back Right Card */}
            <div className="absolute right-0 top-6 w-[220px] aspect-[4/5] rounded-2xl overflow-hidden border border-black/15 dark:border-white/15 opacity-55 rotate-6 scale-90 shadow-lg pointer-events-none">
              <img src={nextFlyer.image} alt="" className="w-full h-full object-cover" />
            </div>

            {/* Front Active Card */}
            <div className="relative z-10 w-[275px] aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#47A24A] bg-black shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeFlyer.id}
                  src={activeFlyer.image}
                  alt={activeFlyer.title}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-4 text-white">
                <div className="flex items-center justify-between text-[10px] font-mono-tech mb-1">
                  <span className="px-2 py-0.5 rounded bg-[#47A24A] font-bold">{activeFlyer.tag}</span>
                  <span>
                    0{reelIndex + 1} / 0{CONSULTANCY_FLYERS.length}
                  </span>
                </div>
                <p className="text-xs font-bold line-clamp-2">{activeFlyer.title}</p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-4 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setReelIndex((i) => (i - 1 + CONSULTANCY_FLYERS.length) % CONSULTANCY_FLYERS.length)
              }
              className="w-9 h-9 rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#0E110F] flex items-center justify-center hover:border-[#47A24A] cursor-pointer"
              aria-label="Previous creative"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#47A24A] hover:bg-[#3d953f] text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause Reel' : 'Play Reel'}</span>
            </button>

            <button
              type="button"
              onClick={() => setReelIndex((i) => (i + 1) % CONSULTANCY_FLYERS.length)}
              className="w-9 h-9 rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#0E110F] flex items-center justify-center hover:border-[#47A24A] cursor-pointer"
              aria-label="Next creative"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
