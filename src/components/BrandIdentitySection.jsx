import { motion } from 'framer-motion';
import { BRAND_PROJECTS } from '../data/siteData';

export default function BrandIdentitySection({ className = 'py-16' }) {
  return (
    <section id="brand-identity" className={`overflow-hidden relative ${className}`}>
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold mb-2">
            Brand <span className="text-[#16A34A] dark:text-[#4ADE80]">Identity</span>
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-lg mx-auto">
            Memorable logos and visual identities that capture your brand's essence.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {BRAND_PROJECTS.map((brand) => (
            <motion.div
              key={brand.id}
              whileHover={{ y: -5 }}
              className="group rounded-2xl bg-white p-4 sm:p-5 flex flex-col items-center justify-between aspect-[4/5] border border-slate-200 hover:border-[#16A34A] shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex-1 flex items-center justify-center w-full p-3">
                <img
                  src={brand.image}
                  alt={brand.title}
                  className="max-w-[130px] max-h-[130px] object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="w-full rounded-full py-2 px-3 text-center bg-[#16A34A] text-white">
                <div className="font-bold text-xs truncate">{brand.title}</div>
                <div className="font-semibold text-[8.5px] text-white/90 uppercase tracking-wider truncate">
                  {brand.subtitle}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
