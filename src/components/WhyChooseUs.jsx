import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Cloud, ShieldCheck, Network, Terminal } from 'lucide-react';
import { WHY_CHOOSE_US, STATS } from '../data/siteData';

const ICONS = [Cloud, ShieldCheck, Network, Terminal];

function AnimatedStat({ stat }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1100;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(stat.numeric * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, stat.numeric]);

  if (stat.isYear) {
    const str = String(Math.round(display)).padStart(4, '0');
    return (
      <div ref={ref} className="p-6">
        <div className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums">
          <span className="text-[#111311] dark:text-white">{str.slice(0, 2)}</span>
          <span className="text-[#47A24A]">{str.slice(2)}</span>
        </div>
        <div className="font-mono-tech mt-1.5 text-[10px] font-bold tracking-[0.18em] text-neutral-500 dark:text-neutral-400 uppercase">
          {stat.label}
        </div>
      </div>
    );
  }

  const formatted = stat.decimals > 0 ? display.toFixed(stat.decimals) : Math.round(display);

  return (
    <div ref={ref} className="p-6">
      <div className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums">
        <span className="text-[#111311] dark:text-white">{formatted}</span>
        <span className="text-[#47A24A]">{stat.valueAccent}</span>
      </div>
      <div className="font-mono-tech mt-1.5 text-[10px] font-bold tracking-[0.18em] text-neutral-500 dark:text-neutral-400 uppercase">
        {stat.label}
      </div>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="relative z-20 w-full py-16 sm:py-22 px-4 sm:px-6 bg-[#F6FAF6] dark:bg-[#0B0D0C] text-[#111311] dark:text-white border-y border-black/10 dark:border-white/10 overflow-hidden transition-colors duration-300">
      <div className="max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-[#47A24A] uppercase">
              02 // WHY CHOOSE US
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2 leading-tight">
              Engineered for{' '}
              <span className="font-editorial italic font-normal text-[#47A24A]">Reliability</span>
            </h2>
            <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Modern architecture, strict security practices, and transparent developer craft power every system we launch.
            </p>
          </div>

          <div className="grid grid-cols-2 border border-black/10 dark:border-white/15 rounded-2xl overflow-hidden divide-x divide-y divide-black/10 dark:divide-white/15 bg-white dark:bg-white/[0.02] shadow-sm">
            {STATS.map((stat) => (
              <AnimatedStat key={stat.label} stat={stat} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.title}
                className="group py-6 px-3 hover:bg-white dark:hover:bg-white/[0.03] transition-colors flex flex-col sm:flex-row sm:items-center gap-4 justify-between rounded-xl"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#47A24A]/15 border border-[#47A24A]/30 text-[#47A24A] flex items-center justify-center shrink-0 group-hover:bg-[#47A24A] group-hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tech text-[11px] font-bold text-[#47A24A]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-lg font-bold">{item.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1 max-w-xl leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <span className="self-start sm:self-center shrink-0 font-mono-tech text-[10px] font-bold uppercase px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-neutral-700 dark:text-neutral-300 bg-white dark:bg-transparent">
                  {item.badge}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
