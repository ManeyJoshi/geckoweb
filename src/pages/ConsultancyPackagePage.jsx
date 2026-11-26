import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Play,
  Pause,
  Heart,
  MessageCircle,
  Share2,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CONSULTANCY_FLYERS, CONSULTANCY_CATEGORIES, SITE_INFO } from '../data/siteData';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Send Us Your Content',
    desc: 'Share the university update, scholarship details, intake information, event details or content you want to promote.',
    previewTitle: 'Workflow Stage: Content Input & Asset Submission',
    bullets: [
      'Topic: September 2025 Australia Intake',
      'Key point: Fast-track offer letters, 20% early-bird merit grant',
      'Requirement: 1:1 Feed Post + 9:16 Story format',
    ],
  },
  {
    step: '02',
    title: 'We Design',
    desc: 'Our creative team prepares professional designs aligned with your consultancy’s branding.',
    previewTitle: 'Workflow Stage: Brand-Consistent Production',
    bullets: [
      'Custom typography & brand color hierarchy',
      'Verified partner university logos & country badges',
      'High-conversion hierarchy optimized for social feeds',
    ],
  },
  {
    step: '03',
    title: 'Review & Revise',
    desc: 'You review the designs and request necessary revisions (up to 2 rounds per design).',
    previewTitle: 'Workflow Stage: Quality & Accuracy Check',
    bullets: [
      'Direct WhatsApp feedback loop with our designers',
      'Verify intake dates, IELTS scores & fee figures',
      'Up to 2 structured revision rounds included',
    ],
  },
  {
    step: '04',
    title: 'Ready to Post',
    desc: 'Final approved creatives are delivered and ready for your social media platforms.',
    previewTitle: 'Workflow Stage: Final Multi-Format Delivery',
    bullets: [
      '1080 × 1350 px Portrait Post (4:5) ready',
      '1080 × 1920 px Story Adaptation (9:16) where required',
      'Crisp export ready for Facebook, Instagram & WhatsApp',
    ],
  },
];

const EXCLUDED_ITEMS = [
  { title: 'Social media posting', desc: 'You control your social passwords and publish directly' },
  { title: 'Meta Ads or boosting', desc: 'Ad budgets and Meta Ads manager remain in-house' },
  { title: 'Social media management', desc: 'DM handling, comment moderation and page admin' },
  { title: 'Caption writing', desc: 'Counselling-specific copy written by your counsellors' },
  { title: 'Video editing or reels', desc: 'Pure focus on high-converting static graphic designs' },
  { title: 'Photography or videography', desc: 'On-site photoshoots or studio videography' },
  { title: 'Lead generation', desc: 'Creative collateral provided; ad funnels not included' },
];

export default function ConsultancyPackagePage() {
  const [category, setCategory] = useState('All Creatives');
  const [reelIndex, setReelIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeWorkflow, setActiveWorkflow] = useState(0);
  const [formatTab, setFormatTab] = useState('post');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = CONSULTANCY_FLYERS.filter(
    (f) => category === 'All Creatives' || f.category === category
  );

  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => setReelIndex((i) => (i + 1) % CONSULTANCY_FLYERS.length), 3200);
    return () => clearInterval(t);
  }, [isPlaying]);

  const handleKey = useCallback(
    (e) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % CONSULTANCY_FLYERS.length);
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i - 1 + CONSULTANCY_FLYERS.length) % CONSULTANCY_FLYERS.length);
    },
    [lightboxIdx]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  const whatsappHref = `https://wa.me/${SITE_INFO.whatsappPhone}?text=${encodeURIComponent(
    "Hi Gecko Works! I'm interested in the Consultancy Creative Package (Growth Creative Plan - NPR 12,999/month, inclusive of VAT) for our education consultancy. Let's discuss our 15 monthly designs."
  )}`;

  const activeFlyer = CONSULTANCY_FLYERS[reelIndex];
  const wf = WORKFLOW_STEPS[activeWorkflow];

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#070807] text-[#111311] dark:text-[#F2F4F2] flex flex-col justify-between overflow-x-clip transition-colors duration-300">
      <Navbar />

      <main className="relative z-20 flex-1">
        {/* Hero */}
        <section className="bg-[#EBF1EB] dark:bg-[#0B0F0C] py-12 sm:py-16 px-4 sm:px-6 border-b border-black/10 dark:border-white/10">
          <div className="max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#47A24A]/15 border border-[#47A24A]/35 text-[#2E7D32] dark:text-[#47A24A] text-[11px] font-bold tracking-[0.16em] uppercase mb-5">
                GECKO WORKS · CONSULTANCY CREATIVE PACKAGE
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight leading-[1.06] mb-4">
                Your dedicated <span className="text-[#47A24A]">creative design</span> team.
              </h1>
              <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-2xl mb-4">
                Professional, brand-consistent social media creatives for education consultancies without hiring a full-time designer.
              </p>
              <p className="text-sm font-bold text-[#2E7D32] dark:text-[#47A24A] mb-7">
                15 custom designs per month · NPR 12,999, inclusive of VAT
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {[
                  ['15 / mo', '15 Designs', 'Monthly support'],
                  ['100% Brand', 'Your Brand', 'Strict consistency'],
                  ['Post + Story', 'Feed + Story', '1:1 & 9:16 ready'],
                  ['2 Rounds', '2 Revisions', 'Guaranteed polish'],
                ].map(([m, t, s]) => (
                  <div
                    key={m}
                    className="rounded-2xl bg-white dark:bg-[#101612] border border-[#47A24A]/25 p-3.5 shadow-sm"
                  >
                    <div className="font-extrabold text-sm sm:text-base text-[#47A24A]">{m}</div>
                    <div className="font-bold text-xs text-slate-900 dark:text-white mt-0.5">{t}</div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400">{s}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#47A24A] hover:bg-[#3d953f] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all"
                >
                  <span>Discuss Your Consultancy</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#creative-showcase"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-neutral-300 dark:border-white/15 hover:border-[#47A24A] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all"
                >
                  <span>Explore Our Creative Work</span>
                </a>
              </div>
            </div>

            {/* Phone Reel */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[320px] rounded-[36px] border-[6px] border-neutral-900 bg-[#0c0d0e] text-white shadow-2xl overflow-hidden">
                <div className="px-5 pt-3 pb-2 flex items-center justify-between text-[11px] font-semibold bg-black/40">
                  <span>9:41</span>
                  <span className="text-[#47A24A] font-bold">
                    Reels 0{reelIndex + 1} / 0{CONSULTANCY_FLYERS.length}
                  </span>
                  <span>5G</span>
                </div>
                <div className="relative aspect-[4/5] bg-black overflow-hidden">
                  <img src={activeFlyer.image} alt={activeFlyer.title} className="w-full h-full object-cover" />
                  <div className="absolute right-3 bottom-14 flex flex-col items-center gap-3 text-[10px] font-bold">
                    <div className="flex flex-col items-center"><Heart className="w-5 h-5 fill-white" />2.4k</div>
                    <div className="flex flex-col items-center"><MessageCircle className="w-5 h-5" />142</div>
                    <div className="flex flex-col items-center"><Share2 className="w-5 h-5" />85</div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/65 to-transparent p-4">
                    <span className="px-2 py-0.5 rounded-full bg-[#47A24A] text-[9px] font-bold uppercase">
                      {activeFlyer.tag}
                    </span>
                    <div className="text-xs font-bold mt-1">{activeFlyer.title}</div>
                  </div>
                </div>
                <div className="px-4 py-3 bg-[#121614] flex items-center justify-between text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setReelIndex((i) => (i - 1 + CONSULTANCY_FLYERS.length) % CONSULTANCY_FLYERS.length)}
                    className="px-3 py-1 rounded-full bg-white/10 hover:bg-[#47A24A] cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#47A24A]/20 text-[#47A24A] cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Pause Reel' : 'Play Reel'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReelIndex((i) => (i + 1) % CONSULTANCY_FLYERS.length)}
                    className="px-3 py-1 rounded-full bg-white/10 hover:bg-[#47A24A] cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Showcase Grid */}
        <section id="creative-showcase" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold tracking-[0.2em] text-[#47A24A] uppercase">
              PORTFOLIO SHOWCASE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2 mb-3">
              A consistent brand. Across every announcement.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              University promotions, scholarships, admissions and student milestones designed to look like they belong to the same consultancy.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {CONSULTANCY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer border ${
                  category === cat
                    ? 'bg-[#47A24A] text-white border-[#47A24A] shadow-md'
                    : 'bg-white dark:bg-[#0d0d0d] text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-white/10 hover:border-[#47A24A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const globalIdx = CONSULTANCY_FLYERS.findIndex((f) => f.id === item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => setLightboxIdx(globalIdx)}
                  className="group rounded-[26px] border border-neutral-200 dark:border-white/10 hover:border-[#47A24A] bg-white dark:bg-[#0b0d0c] overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#47A24A] text-white text-[10px] font-bold uppercase tracking-wider">
                      {item.tag}
                    </div>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-bold">
                        <Eye className="w-4 h-4 text-[#47A24A]" /> View Full Creative
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-[#47A24A] uppercase tracking-wider mb-1">
                        {item.category} · {item.format}
                      </div>
                      <h3 className="font-display font-bold text-lg leading-snug mb-2">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-white/10 text-[11px] font-semibold text-neutral-500">
                      Design Focus: {item.highlight}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Multi-Format Delivery */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-[#050507] border-y border-neutral-200 dark:border-white/10">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold tracking-[0.2em] text-[#47A24A] uppercase">
                MULTI-FORMAT DELIVERY
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold mt-2 mb-3">
                One message. Designed for every placement.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed">
                A story is not just a cropped square post. Our team crafts distinct compositions for each placement ensuring headlines, contact details, and link sticker zones fit the format naturally.
              </p>

              <div className="flex gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => setFormatTab('post')}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                    formatTab === 'post'
                      ? 'bg-[#47A24A] text-white border-[#47A24A]'
                      : 'bg-white dark:bg-[#0d0d0d] border-neutral-200 dark:border-white/10'
                  }`}
                >
                  Portrait Post (4:5) · 1080 × 1350 px
                </button>
                <button
                  type="button"
                  onClick={() => setFormatTab('story')}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                    formatTab === 'story'
                      ? 'bg-[#47A24A] text-white border-[#47A24A]'
                      : 'bg-white dark:bg-[#0d0d0d] border-neutral-200 dark:border-white/10'
                  }`}
                >
                  Story Adaptation (9:16) · 1080 × 1920 px
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div
                className={`rounded-3xl border-2 border-[#47A24A] overflow-hidden shadow-2xl transition-all duration-300 bg-neutral-900 ${
                  formatTab === 'post' ? 'w-[280px] aspect-[4/5]' : 'w-[230px] aspect-[9/16]'
                }`}
              >
                <img
                  src="/flyers/visa-consulting-5.png"
                  alt="Format Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Plan & Inclusions */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto">
          <div className="rounded-[32px] border-2 border-[#47A24A]/50 bg-gradient-to-br from-[#47A24A]/10 via-white to-white dark:from-[#47A24A]/15 dark:via-[#090c0a] dark:to-[#090c0a] p-7 sm:p-12 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-neutral-200 dark:border-white/10">
              <div>
                <span className="text-xs font-bold tracking-[0.2em] text-[#47A24A] uppercase">
                  MONTHLY SERVICE PLAN
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2">
                  Growth Creative Plan
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 mt-2 max-w-xl">
                  Get 15 professionally designed creatives every month, tailored to your consultancy’s branding and promotional needs.
                </p>
              </div>
              <div className="shrink-0">
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#47A24A]">
                  NPR 12,999 <span className="text-lg font-bold text-neutral-500">/ Month</span>
                </div>
                <div className="text-xs font-semibold text-neutral-500 mt-1">
                  Inclusive of 13% VAT · 1-month starter engagement
                </div>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#47A24A] hover:bg-[#3d953f] text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
                >
                  <span>Start Your 1-Month Engagement</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
              {[
                {
                  title: 'Campaign Creatives',
                  items: [
                    'University promotion creatives',
                    'Course and program promotion designs',
                    'Scholarship announcement posts',
                    'Intake and admission creatives',
                    'Application deadline posts',
                    'Seminar and event creatives',
                  ],
                },
                {
                  title: 'Brand & Student Stories',
                  items: [
                    'Student testimonial & success story designs',
                    'Visa grants and important update creatives',
                    'Festival and occasion creatives',
                  ],
                },
                {
                  title: 'Delivery & Consistency',
                  items: [
                    '15 custom graphic designs per month',
                    'Facebook and Instagram post sizes',
                    'Story-size adaptation where required',
                    'Consistent brand styling throughout the month',
                    'Up to 2 revision rounds per design',
                  ],
                },
              ].map((col) => (
                <div key={col.title}>
                  <h3 className="font-display font-bold text-lg mb-4 text-[#47A24A]">{col.title}</h3>
                  <ul className="space-y-2.5">
                    {col.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                        <Check className="w-4 h-4 text-[#47A24A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-[#050507] border-y border-neutral-200 dark:border-white/10">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-bold tracking-[0.2em] text-[#47A24A] uppercase">HOW IT WORKS</span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2">
                Simple Working Process
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mt-2">
                A frictionless creative workflow designed for busy education consultants and managing directors.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 space-y-3">
                {WORKFLOW_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveWorkflow(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                      activeWorkflow === idx
                        ? 'bg-white dark:bg-[#0d120e] border-[#47A24A] shadow-md'
                        : 'bg-white/60 dark:bg-white/[0.02] border-neutral-200 dark:border-white/10 hover:border-[#47A24A]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-[#47A24A]">{s.step}</span>
                      <span className="font-display font-bold text-lg">{s.title}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1.5">{s.desc}</p>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-6 rounded-[28px] border border-[#47A24A]/35 bg-white dark:bg-[#0b0e0c] p-7 shadow-xl">
                <div className="text-xs font-bold tracking-wider uppercase text-[#47A24A] mb-2">
                  Step {wf.step} · {wf.previewTitle}
                </div>
                <h3 className="font-display text-2xl font-extrabold mb-3">{wf.title}</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-6">{wf.desc}</p>
                <div className="rounded-2xl bg-slate-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 p-5 space-y-2.5">
                  {wf.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-2.5 text-sm font-medium">
                      <span className="w-2 h-2 rounded-full bg-[#47A24A]" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scope & Why Gecko Works */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto space-y-16">
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold tracking-[0.2em] text-[#47A24A] uppercase">
                TRANSPARENT SERVICE DEFINITION
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold mt-2">Package Scope</h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
                This package covers graphic design services only. Clear boundaries keep our turnaround fast, our focus sharp, and the price strictly at NPR 12,999/month.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EXCLUDED_ITEMS.map((ex) => (
                <div
                  key={ex.title}
                  className="p-5 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0d0c]"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-red-500 mb-1.5">
                    <X className="w-4 h-4" />
                    <span>{ex.title}</span>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400">{ex.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] bg-[#47A24A] text-white p-8 sm:p-14 text-center shadow-2xl">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/80">
              START YOUR CREATIVE RETENTION
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-3 mb-4">
              Your next month of creatives, taken care of.
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto mb-7">
              NPR 12,999 / Month (Inc. VAT) · 15 Professional Graphic Designs · 1-Month Starter Engagement · Dedicated Creative Support
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white text-[#2E7D32] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:scale-105 transition-transform"
            >
              <span>Let’s Discuss Your Consultancy</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-white dark:bg-[#0d0d0d] rounded-3xl border-2 border-[#47A24A] p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="absolute top-6 right-6 z-20 w-9 h-9 rounded-full bg-black/75 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={CONSULTANCY_FLYERS[lightboxIdx].image}
                alt={CONSULTANCY_FLYERS[lightboxIdx].title}
                className="w-full rounded-2xl object-contain max-h-[70vh] bg-black"
              />
              <div className="flex items-center justify-between mt-4 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i - 1 + CONSULTANCY_FLYERS.length) % CONSULTANCY_FLYERS.length)
                  }
                  className="p-2 rounded-full border border-neutral-300 dark:border-white/15 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="text-center">
                  <div className="font-bold text-sm">{CONSULTANCY_FLYERS[lightboxIdx].title}</div>
                  <div className="text-xs text-[#47A24A]">
                    {CONSULTANCY_FLYERS[lightboxIdx].category}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((i) => (i + 1) % CONSULTANCY_FLYERS.length)}
                  className="p-2 rounded-full border border-neutral-300 dark:border-white/15 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
