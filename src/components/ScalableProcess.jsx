import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';

export default function ScalableProcess() {
  return (
    <section className="relative z-20 w-full py-16 sm:py-22 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-[1220px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12 pb-6 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-[#47A24A] uppercase">
              03 // SCALABLE SOLUTIONS PROCESS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2">
              Scalable Solutions <span className="font-editorial italic font-normal text-[#47A24A]">Process</span>
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-lg bg-[#47A24A] hover:bg-[#3d953f] text-white font-bold text-xs tracking-wider uppercase shadow-sm transition-all"
          >
            <span>Explore Our All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 5-Card Staggered Swiss Grid (3 top + 2 wide bottom) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {PROCESS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className={`group surface-card rounded-2xl p-6 flex flex-col justify-between hover:border-[#47A24A] transition-all relative overflow-hidden ${
                idx < 3 ? 'md:col-span-2' : 'md:col-span-3'
              }`}
            >
              <span className="pointer-events-none absolute -top-3 right-4 font-display text-7xl font-black text-black/[0.04] dark:text-white/[0.04] select-none">
                {item.step}
              </span>

              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-neutral-100 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center p-2">
                    <img src={item.icon} alt={item.title} className="w-7 h-7 object-contain" />
                  </div>
                  <span className="font-mono-tech text-xs font-bold text-[#47A24A]">STEP {item.step}</span>
                </div>

                <h3 className="font-display text-xl font-bold mb-2.5 group-hover:text-[#47A24A] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-black/10 dark:border-white/10">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded bg-[#47A24A]/10 text-[#47A24A] text-[11px] font-bold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
