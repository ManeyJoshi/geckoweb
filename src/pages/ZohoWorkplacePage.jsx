import { Check, ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ZOHO_PLANS, SITE_INFO } from '../data/siteData';

export default function ZohoWorkplacePage() {
  return (
    <div className="relative min-h-screen bg-white dark:bg-[#070807] text-[#111311] dark:text-[#F2F4F2] flex flex-col justify-between transition-colors duration-300">
      <Navbar />

      <main className="flex-1 max-w-[1220px] mx-auto w-full px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0D1410] border border-[#16A34A]/30 font-mono-tech text-[11px] font-bold text-[#16A34A] dark:text-[#4ADE80] uppercase tracking-wider mb-5">
            <img src="/img/zoho-logo.png" alt="Zoho Workplace" className="w-4 h-4 object-contain" />
            <span>Zoho Workplace Partner Nepal</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] mb-5">
            Transform your workflow <span className="text-[#16A34A] dark:text-[#4ADE80]">Zoho Workplace.</span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
            The complete suite of productivity and collaboration tools designed to streamline your operations. Expertly deployed and supported in Nepal by Gecko Works.
          </p>
          <a
            href="#zoho-plans"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-950 dark:bg-[#22C55E] hover:bg-[#16A34A] dark:hover:bg-[#4ADE80] text-white dark:text-black font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all"
          >
            <span>EXPLORE PLANS</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div id="zoho-plans" className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold">Choose Your Perfect Plan</h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mt-2">
            Simple, transparent pricing for teams of all sizes. Billed annually with 13% VAT.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ZOHO_PLANS.map((plan) => {
            const waHref = `https://wa.me/${SITE_INFO.whatsappPhone}?text=${encodeURIComponent(
              `Hi Gecko Works! I'm interested in Zoho Workplace ${plan.name} (${plan.price}${plan.period}).`
            )}`;

            return (
              <div
                key={plan.name}
                className={`surface-card rounded-[30px] p-7 sm:p-8 flex flex-col justify-between transition-all ${
                  plan.popular ? 'border-2 border-[#16A34A] dark:border-[#4ADE80] shadow-2xl' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-display text-2xl font-extrabold">{plan.name}</h3>
                    {plan.popular && (
                      <span className="px-3 py-1 rounded-full bg-[#16A34A] dark:bg-[#22C55E] text-white dark:text-black text-[10px] font-extrabold uppercase">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mb-5">
                    {plan.subtitle}
                  </p>

                  <div className="font-display text-4xl font-extrabold text-[#16A34A] dark:text-[#4ADE80]">
                    {plan.price}{' '}
                    <span className="text-sm font-semibold text-neutral-500">{plan.period}</span>
                  </div>
                  <div className="text-xs font-semibold text-neutral-500 mt-1 mb-6">{plan.billing}</div>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-full bg-slate-950 dark:bg-[#22C55E] hover:bg-[#16A34A] dark:hover:bg-[#4ADE80] text-white dark:text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all mb-7"
                  >
                    <span>Order Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                    Top Features
                  </div>
                  <ul className="space-y-2.5 text-sm mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-black/10 dark:border-white/10">
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
                    Apps Included
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {plan.apps.map((a) => (
                      <span
                        key={a}
                        className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#16A34A]/10 dark:bg-[#4ADE80]/15 text-[#16A34A] dark:text-[#4ADE80]"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
