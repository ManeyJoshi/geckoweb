import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CAPABILITIES } from '../data/siteData';

export default function ServicesPage() {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#070807] text-[#111311] dark:text-[#F2F4F2] flex flex-col justify-between overflow-x-clip transition-colors duration-300">
      <Navbar />

      <main className="relative z-20 flex-1 flex flex-col pt-6 sm:pt-10">
        <section className="max-w-[1220px] mx-auto px-4 sm:px-6 w-full pb-16">
          {/* Hero Banner */}
          <div className="group relative rounded-[32px] overflow-hidden min-h-[360px] sm:min-h-[440px] flex flex-col justify-end p-6 sm:p-10 md:p-14 border border-black/10 dark:border-white/10 hover:border-[#16A34A] dark:hover:border-[#4ADE80] shadow-2xl bg-neutral-950 transition-all duration-300 mb-12">
            <img
              src="/img/services_puzzle_hero.jpg"
              alt="Services & Engineering Capabilities"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/25 pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-[#4ADE80] uppercase mb-3 block">
                CAPABILITIES & SYSTEMS
              </span>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08] mb-4">
                Services & Engineering Capabilities
              </h1>
              <p className="text-sm sm:text-base text-neutral-200 font-medium leading-relaxed max-w-2xl">
                From high-conversion digital branding to custom enterprise software, we engineer resilient web systems built for long-term growth, search visibility, and maximum speed.
              </p>
            </div>
          </div>

          {/* Consultancy Creative Package Promo Banner */}
          <div className="mb-12 p-6 sm:p-8 rounded-[28px] surface-card border-[#16A34A]/35 dark:border-[#4ADE80]/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.18em] text-[#16A34A] dark:text-[#4ADE80] uppercase">
                FEATURED RETAINER
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold mt-1">
                Gecko Works Consultancy Creative Package
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-1.5 max-w-2xl">
                15 custom monthly social creatives tailored for education consultancies NPR 12,999/mo (inclusive VAT). 1-month starter engagement, no long-term lock-in.
              </p>
            </div>
            <Link
              to="/consultancy-creative-package"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-slate-950 dark:bg-[#22C55E] hover:bg-[#16A34A] dark:hover:bg-[#4ADE80] text-white dark:text-black font-bold text-xs sm:text-sm tracking-wider uppercase shadow-md transition-all shrink-0"
            >
              <span>Explore Package</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Specialized Capabilities */}
          <div className="mb-8">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
              Specialized <span className="text-[#16A34A] dark:text-[#4ADE80]">Capabilities</span>
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base mt-1.5">
              Select a service below to view our full deliverable roadmap and stack details.
            </p>
          </div>

          <div className="flex flex-col gap-4 w-full">
            {CAPABILITIES.map((cap) => {
              const isOpen = activeId === cap.id;
              return (
                <div
                  key={cap.id}
                  onClick={() => setActiveId(isOpen ? null : cap.id)}
                  className={`group surface-card rounded-[24px] transition-all duration-300 cursor-pointer overflow-hidden ${
                    isOpen ? 'border-[#16A34A] dark:border-[#4ADE80] shadow-xl' : 'hover:border-[#16A34A]/60'
                  }`}
                >
                  <div className="px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4">
                    <span
                      className={`font-display font-bold text-sm sm:text-base tracking-wide uppercase transition-colors ${
                        isOpen ? 'text-[#16A34A] dark:text-[#4ADE80]' : 'group-hover:text-[#16A34A] dark:group-hover:text-[#4ADE80]'
                      }`}
                    >
                      {cap.title}
                    </span>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden sm:inline-block font-mono-tech text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                        {cap.category}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#16A34A] dark:bg-[#22C55E] text-white dark:text-black border-transparent rotate-45'
                            : 'border-black/15 dark:border-white/15 group-hover:bg-[#16A34A] dark:group-hover:bg-[#22C55E] group-hover:text-white dark:group-hover:text-black'
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-8 pb-7 pt-4 border-t border-black/10 dark:border-white/10">
                          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl mb-5 font-medium">
                            {cap.description}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                            {cap.deliverables.map((del) => (
                              <div key={del} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
                                <span className="w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#4ADE80] shrink-0" />
                                <span>{del}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/10 dark:border-white/10">
                            <div className="flex flex-wrap gap-2">
                              {cap.tags.map((t) => (
                                <span
                                  key={t}
                                  className="text-[11px] font-bold bg-[#16A34A]/10 dark:bg-[#4ADE80]/15 text-[#16A34A] dark:text-[#4ADE80] px-3 py-1 rounded-full"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>

                            <Link
                              to="/contact"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-2 bg-slate-950 dark:bg-[#22C55E] hover:bg-[#16A34A] dark:hover:bg-[#4ADE80] text-white dark:text-black rounded-full px-5 py-2.5 text-xs font-extrabold tracking-wider uppercase transition-all shadow-md"
                            >
                              <span>START THIS PROJECT</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
