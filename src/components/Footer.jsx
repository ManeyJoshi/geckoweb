import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp, MapPin, Phone, Mail } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { SITE_INFO } from '../data/siteData';

const NAV_LINKS = [
  { num: '01', label: 'Home', href: '/' },
  { num: '02', label: 'Services', href: '/services' },
  { num: '03', label: 'Our Story', href: '/story' },
  { num: '04', label: 'Portfolio', href: '/portfolio' },
  { num: '05', label: 'Team', href: '/story#team' },
  { num: '06', label: 'Journal', href: '/blog' },
  { num: '07', label: 'Contact', href: '/contact' },
];

const TICKER_ITEMS = [
  'SAAS PLATFORMS',
  'DIGITAL STRATEGY',
  'BRAND EXPERIENCE',
  'ENTERPRISE ERP & OMS',
  'CLOUD INFRASTRUCTURE',
  '24/7 PRODUCTION',
  'KATHMANDU NEPAL',
];

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="relative z-20 w-full bg-[#F6FAF6] dark:bg-[#0B0D0C] text-[#111311] dark:text-white border-t border-black/10 dark:border-white/10 overflow-hidden transition-colors duration-300">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-black/10 dark:border-white/10">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <Link to="/" className="inline-flex items-center mb-4">
                <img
                  src={theme === 'light' ? '/logo/black.png' : '/logo/white.png'}
                  alt="Gecko Works Nepal"
                  className="h-11 w-auto object-contain"
                />
              </Link>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-[390px]">
                {SITE_INFO.description}
              </p>
            </div>

            <div className="relative w-full max-w-[350px] h-[135px] rounded-2xl overflow-hidden border border-black/10 dark:border-white/15 shadow-sm group">
              <iframe
                src={SITE_INFO.mapsEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Gecko Works Nepal Google Map"
              />
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-2.5 left-2.5 bg-white text-black hover:bg-[#47A24A] hover:text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow flex items-center gap-1 transition-all z-10"
              >
                <span>Open in Maps</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-neutral-500 dark:text-neutral-400 uppercase mb-5">
              NAVIGATION
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.num}>
                  <Link
                    to={item.href}
                    className="inline-flex items-center gap-3 group text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:text-[#47A24A] transition-colors"
                  >
                    <span className="font-mono-tech text-[#47A24A] text-xs font-bold w-5">{item.num}</span>
                    <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <h4 className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-neutral-500 dark:text-neutral-400 uppercase mb-5">
              DIRECT COMMS
            </h4>
            {[
              { label: 'HEADQUARTERS', value: SITE_INFO.address, href: SITE_INFO.mapsUrl, icon: MapPin, ext: true },
              { label: 'PHONE', value: SITE_INFO.phone, href: 'tel:+9779761424028', icon: Phone },
              { label: 'EMAIL', value: SITE_INFO.email, href: `mailto:${SITE_INFO.email}`, icon: Mail },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.ext ? '_blank' : undefined}
                  rel={c.ext ? 'noopener noreferrer' : undefined}
                  className="surface-card rounded-xl p-3 px-4 flex items-center gap-3 hover:border-[#47A24A] transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#47A24A]/15 text-[#47A24A] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[9.5px] font-bold text-[#47A24A] uppercase">{c.label}</div>
                    <div className="text-xs font-bold truncate">{c.value}</div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
            GECKO WORKS <span className="font-editorial italic font-normal text-[#47A24A]">Nepal</span>
          </div>
          <div className="flex items-center gap-2">
            {[
              {
                name: 'Facebook',
                href: SITE_INFO.socials.facebook,
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                ),
              },
              {
                name: 'Instagram',
                href: SITE_INFO.socials.instagram,
                icon: (
                  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                ),
              },
              {
                name: 'TikTok',
                href: SITE_INFO.socials.tiktok,
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                ),
              },
              {
                name: 'LinkedIn',
                href: SITE_INFO.socials.linkedin,
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                ),
              },
            ].map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                title={s.name}
                className="w-9 h-9 rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-transparent flex items-center justify-center hover:bg-[#47A24A] hover:text-white hover:border-[#47A24A] transition-all"
              >
                {s.icon}
              </a>
            ))}

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="ml-2 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-transparent font-mono-tech text-[10px] font-bold uppercase hover:bg-[#47A24A] hover:text-white hover:border-[#47A24A] transition-all cursor-pointer"
            >
              <span>TOP</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      <div className="w-full border-y border-black/10 dark:border-white/10 bg-white dark:bg-black/50 py-3 overflow-hidden">
        <div className="animate-ticker flex items-center gap-7 font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-neutral-500 dark:text-neutral-400 uppercase whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-5">
              <span>{item}</span>
              <span className="text-[#47A24A]">+</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-4 text-center sm:text-left font-mono-tech text-[10.5px] text-neutral-500">
        © 2025 GECKO WORKS NEPAL. ALL RIGHTS RESERVED. · {theme === 'dark' ? 'NIGHT EDITION' : 'DAY EDITION'}
      </div>
    </footer>
  );
}
