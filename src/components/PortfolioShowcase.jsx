import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus, Globe } from 'lucide-react';
import { PROJECTS } from '../data/siteData';

export default function PortfolioShowcase({ showHeader = true, className = '' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROJECTS[activeIndex];

  return (
    <section
      id="solutions"
      className={`relative z-20 w-full py-16 sm:py-22 px-4 sm:px-6 overflow-hidden ${className}`}
    >
      <div className="max-w-[1220px] mx-auto">
        {showHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12 pb-6 border-b border-black/10 dark:border-white/10">
            <div>
              <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-[#47A24A] uppercase">
                01 // SELECTED WORKS
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2">
                Built With <span className="font-editorial italic font-normal text-[#47A24A]">Purpose</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl">
                From online stores to business software, we create digital experiences that help businesses connect with customers and make everyday work easier.
              </p>
            </div>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#0E110F] hover:border-[#47A24A] font-bold text-xs tracking-wider uppercase transition-all"
            >
              <span>View Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Expanding Accordion Project List */}
          <div className="lg:col-span-5 divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
            {PROJECTS.map((proj, idx) => {
              const active = idx === activeIndex;
              return (
                <div key={proj.name} className="py-4">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="w-full flex items-center justify-between gap-3 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono-tech text-xs font-bold ${
                          active ? 'text-[#47A24A]' : 'text-neutral-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <div
                          className={`font-display text-lg font-bold transition-colors ${
                            active ? 'text-[#47A24A]' : 'group-hover:text-[#47A24A]'
                          }`}
                        >
                          {proj.name}
                        </div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400">{proj.category}</div>
                      </div>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-[#47A24A] border-[#47A24A] text-white'
                          : 'border-black/15 dark:border-white/15 text-neutral-500'
                      }`}
                    >
                      {active ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {active && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pl-8 space-y-3">
                          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                            {proj.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {proj.tags.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-0.5 rounded bg-[#47A24A]/10 text-[#47A24A] text-[11px] font-bold"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#47A24A] hover:underline pt-1"
                          >
                            <span>Explore Project ({proj.urlDisplay})</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Perspective Browser Stage */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-2xl overflow-hidden shadow-2xl">
              <div className="h-10 px-4 bg-[#181918] text-white flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex items-center gap-1.5 font-mono-tech text-[11px] text-neutral-300">
                  <Globe className="w-3 h-3 text-[#47A24A]" />
                  <span>{current.urlDisplay}</span>
                </div>
                <span className="font-mono-tech text-[10px] text-[#47A24A] font-bold">
                  0{activeIndex + 1} / 0{PROJECTS.length}
                </span>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden" style={{ backgroundColor: current.screenBg }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.name}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
