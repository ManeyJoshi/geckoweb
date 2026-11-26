import { Link } from 'react-router-dom';
import { Check, ArrowUpRight, Shield, HardDrive, MessageSquare, FileText } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SITE_INFO } from '../data/siteData';

export default function GoogleWorkspacePage() {
  const waHref = `https://wa.me/${SITE_INFO.whatsappPhone}?text=${encodeURIComponent(
    "Hi Gecko Works! I'd like to order Google Workspace Business Starter (Rs. 633/user/month)."
  )}`;

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#070807] text-[#111311] dark:text-[#F2F4F2] flex flex-col justify-between transition-colors duration-300">
      <Navbar />

      <main className="flex-1 max-w-[1220px] mx-auto w-full px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0D1410] border border-[#16A34A]/30 font-mono-tech text-[11px] font-bold text-[#16A34A] dark:text-[#4ADE80] uppercase tracking-wider mb-5">
              <img src="/img/google-logo.png" alt="Google Workspace" className="w-4 h-4 object-contain" />
              <span>Google Workspace Partner Nepal</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.08] mb-5">
              Professional email & <span className="text-[#16A34A] dark:text-[#4ADE80]">collaboration tools.</span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
              Do your best work with the world's most popular business suite. We partner directly with Google hosting providers to bring you the Business Starter Pack at unbeatable local prices with full setup support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="surface-card rounded-2xl p-5">
                <h3 className="font-bold text-base text-[#16A34A] dark:text-[#4ADE80] mb-1.5">Zero-Hassle Migration</h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  We handle moving your old emails, contacts, and calendar data to Google Workspace without any downtime.
                </p>
              </div>
              <div className="surface-card rounded-2xl p-5">
                <h3 className="font-bold text-base text-[#16A34A] dark:text-[#4ADE80] mb-1.5">Local Support & Billing</h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  Skip the international credit card fees. Pay conveniently in NPR and get support directly from our Kathmandu team.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card rounded-[32px] border-2 border-[#16A34A] dark:border-[#4ADE80] p-7 sm:p-9 shadow-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[#16A34A] dark:bg-[#22C55E] text-white dark:text-black text-[11px] font-extrabold uppercase tracking-wider mb-4">
                Most Popular Choice
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">Business Starter</h2>

              <div className="mt-4 flex items-center gap-3">
                <span className="text-lg line-through text-neutral-400 font-semibold">Rs. 10644</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#16A34A]/15 dark:bg-[#4ADE80]/15 text-[#16A34A] dark:text-[#4ADE80] text-xs font-extrabold">
                  40% OFF
                </span>
              </div>

              <div className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#16A34A] dark:text-[#4ADE80]">
                Rs. 633 <span className="text-base font-semibold text-neutral-500">/user/month</span>
              </div>
              <p className="text-xs text-neutral-500 mt-2">
                You pay Rs. 7596 today. Affordable hosting for personal websites & businesses.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-full bg-slate-950 dark:bg-[#22C55E] hover:bg-[#16A34A] dark:hover:bg-[#4ADE80] text-white dark:text-black font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <span>Order Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="w-full py-3 rounded-full border border-black/15 dark:border-white/15 hover:border-[#16A34A] text-center font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Request Custom Quote
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: HardDrive, title: 'Storage', items: ['30GB Cloud Storage'] },
            {
              icon: MessageSquare,
              title: 'Communicate',
              items: [
                'Secured & Personalized Gmail',
                'Always in Track with Schedule',
                'HD Video Calls (100 Users)',
                'Gossip Secretly in your Group',
              ],
            },
            {
              icon: FileText,
              title: 'Collaborate',
              items: [
                'Documents with Google Docs',
                'Data Insights with Google Sheets',
                'Present with Google Slides',
                'Surveys, To-dos and Many More',
              ],
            },
            {
              icon: Shield,
              title: 'Control',
              items: [
                'Basic Security & Admin Control',
                'Standard Endpoint Management',
                'Smart Search with Workspace',
                'Vault for eDiscovery',
                'Backup options for Drive and Gmail',
              ],
            },
          ].map((col) => {
            const Icon = col.icon;
            return (
              <div key={col.title} className="surface-card rounded-3xl p-6">
                <div className="w-11 h-11 rounded-2xl bg-[#16A34A]/10 dark:bg-[#4ADE80]/15 text-[#16A34A] dark:text-[#4ADE80] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg mb-4">{col.title}</h3>
                <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-300">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
