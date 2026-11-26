import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PortfolioShowcase from '../components/PortfolioShowcase';
import BrandIdentitySection from '../components/BrandIdentitySection';
import VideoReelsSection from '../components/VideoReelsSection';

const FILTERS = ['ALL PROJECTS', 'WEB DESIGN', 'BRANDING', 'SOCIAL MEDIA'];

export default function PortfolioPage() {
  const [filter, setFilter] = useState('ALL PROJECTS');

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#070807] text-[#111311] dark:text-[#F2F4F2] flex flex-col justify-between overflow-x-clip transition-colors duration-300">
      <Navbar />

      <main className="relative z-20 flex-1 flex flex-col bg-arch-grid">
        <section className="relative z-10 flex flex-col items-center justify-center py-14 sm:py-20 px-4 sm:px-6 text-center max-w-[1220px] mx-auto">
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-[#16A34A] dark:text-[#4ADE80] uppercase mb-4">
            CURATED WORK
          </span>
          <h1 className="font-display flex flex-col items-center text-4xl sm:text-6xl lg:text-[76px] font-extrabold tracking-tight leading-[1.05]">
            <span className="text-[#16A34A] dark:text-[#4ADE80]">Digital Excellence</span>
            <span className="mt-1.5">Crafted with Care.</span>
          </h1>
          <p className="mt-5 text-sm sm:text-lg text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed max-w-2xl mx-auto">
            Explore our curated portfolio of high-performance websites, brand identities, and engaging video production.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-[13px] font-bold tracking-wider uppercase transition-all cursor-pointer border ${
                    active
                      ? 'bg-slate-950 dark:bg-[#22C55E] text-white dark:text-black border-transparent shadow-lg scale-105'
                      : 'bg-white dark:bg-[#0B100D] text-neutral-700 dark:text-neutral-300 border-black/10 dark:border-white/10 hover:border-[#16A34A]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </section>

        {(filter === 'ALL PROJECTS' || filter === 'WEB DESIGN') && (
          <PortfolioShowcase showHeader={true} className="pt-4 pb-20" />
        )}

        {(filter === 'ALL PROJECTS' || filter === 'BRANDING') && (
          <BrandIdentitySection className="py-16 sm:py-24 border-t border-black/10 dark:border-white/10" />
        )}

        {(filter === 'ALL PROJECTS' || filter === 'SOCIAL MEDIA') && (
          <VideoReelsSection className="py-16 sm:py-24 border-t border-black/10 dark:border-white/10" />
        )}
      </main>

      <Footer />
    </div>
  );
}
