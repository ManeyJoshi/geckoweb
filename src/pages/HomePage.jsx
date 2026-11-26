import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Layers, Sparkles, MonitorSmartphone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PortfolioShowcase from '../components/PortfolioShowcase';
import WhyChooseUs from '../components/WhyChooseUs';
import ScalableProcess from '../components/ScalableProcess';
import ConsultancyHighlight from '../components/ConsultancyHighlight';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';
import { CLIENT_LOGOS, BLOG_POSTS } from '../data/siteData';

export default function HomePage() {
  const leadPost = BLOG_POSTS[0];
  const secondaryPosts = BLOG_POSTS.slice(1, 3);

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#070807] text-[#111311] dark:text-[#F2F4F2] flex flex-col justify-between overflow-x-clip transition-colors duration-300">
      <Navbar />

      <main className="relative z-10 flex-1 flex flex-col">
        {/* 1. EDITORIAL LUXURY HERO + 4-TILE STUDIO COLLAGE */}
        <section className="relative bg-arch-grid px-4 sm:px-6 pt-12 sm:pt-16 pb-16 sm:pb-20 overflow-hidden">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[300px] bg-[#47A24A]/15 blur-[130px] rounded-full" />

          <div className="max-w-[1220px] mx-auto relative z-10">
            {/* Editorial Headline Block */}
            <div className="max-w-[920px]">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold tracking-[0.18em] uppercase text-[#47A24A] mb-5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>DIGITAL AGENCY · SOFTWARE & BRAND STUDIO · NEPAL</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="font-display text-[40px] sm:text-6xl lg:text-[72px] font-extrabold leading-[1.03] tracking-tight"
              >
                Digital Experiences That{' '}
                <span className="font-editorial italic font-normal text-[#47A24A] text-[46px] sm:text-[70px] lg:text-[84px] leading-none">
                  Shape Identities
                </span>
              </motion.h1>

              <div className="mt-7 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  className="text-base sm:text-[17px] text-neutral-600 dark:text-neutral-400 font-medium leading-relaxed max-w-xl"
                >
                  We architect digital scale. Bridging local ambition and global standards, we integrate strategy, design, and technology to build brand assets that convert.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.18 }}
                  className="flex flex-wrap items-center gap-3 shrink-0"
                >
                  <a
                    href="#solutions"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#47A24A] hover:bg-[#3d953f] text-white font-bold text-xs tracking-wider uppercase shadow-md transition-all"
                  >
                    <span>Explore Solutions</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#0E110F] hover:border-[#47A24A] font-bold text-xs tracking-wider uppercase transition-all"
                  >
                    <span>Free Consultation</span>
                  </a>
                </motion.div>
              </div>
            </div>

            {/* 4-Tile Asymmetric Studio Collage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-4"
            >
              {/* Tile 1: Wide Featured Project Preview */}
              <Link
                to="/portfolio"
                className="md:col-span-6 group relative rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-neutral-950 aspect-[16/10]"
              >
                <img
                  src="/projects/yello.png"
                  alt="Yello Store E-commerce"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-5 flex items-end justify-between">
                  <div>
                    <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#47A24A]">
                      01 // FEATURED BUILD
                    </span>
                    <div className="text-white font-bold text-lg">Yello Store · E-Commerce</div>
                  </div>
                  <span className="w-9 h-9 rounded-lg bg-[#47A24A] text-white flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>

              {/* Tile 2: Consultancy Creative Package */}
              <Link
                to="/consultancy-creative-package"
                className="md:col-span-3 group relative rounded-2xl overflow-hidden border border-[#47A24A]/25 dark:border-white/10 bg-[#F4FAF4] dark:bg-[#0E110F] text-[#111311] dark:text-white p-5 flex flex-col justify-between min-h-[220px] shadow-sm hover:border-[#47A24A] transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-[#47A24A] text-white text-[10px] font-bold uppercase">
                    NPR 12,999 / MO
                  </span>
                  <Layers className="w-4 h-4 text-[#47A24A]" />
                </div>
                <div className="my-3 flex items-center gap-2 overflow-hidden">
                  <img src="/flyers/visa-consulting-5.png" alt="Consultancy Flyer" className="w-16 h-20 rounded-lg object-cover border border-black/10 dark:border-white/15" />
                  <img src="/flyers/visa-consulting-1.png" alt="Consultancy Flyer" className="w-16 h-20 rounded-lg object-cover border border-black/10 dark:border-white/15 -ml-4 rotate-3" />
                  <img src="/flyers/visa-consulting-4.png" alt="Consultancy Flyer" className="w-16 h-20 rounded-lg object-cover border border-black/10 dark:border-white/15 -ml-4 rotate-6" />
                </div>
                <div>
                  <div className="font-bold text-sm group-hover:text-[#47A24A] transition-colors">
                    Consultancy Creative Package
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400">15 custom monthly designs</div>
                </div>
              </Link>

              {/* Tile 3: SaaS + Telemetry */}
              <div className="md:col-span-3 flex flex-col gap-4">
                <Link
                  to="/services"
                  className="surface-card flex-1 rounded-2xl p-5 flex flex-col justify-between hover:border-[#47A24A] transition-all"
                >
                  <div className="flex items-center justify-between">
                    <MonitorSmartphone className="w-5 h-5 text-[#47A24A]" />
                    <ArrowUpRight className="w-4 h-4 text-neutral-400" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">RMS & OMS Systems</div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                      Custom POS, ERP & Cloud Suites
                    </div>
                  </div>
                </Link>

                <div className="rounded-2xl bg-[#47A24A] text-white p-5 flex items-center justify-between">
                  <div>
                    <div className="font-display text-3xl font-extrabold leading-none">4.9/5</div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider mt-1 text-white/90">
                      100+ Trusted Brands
                    </div>
                  </div>
                  <span className="font-mono-tech text-xs font-bold px-2.5 py-1 rounded bg-black/20">
                    EST. 2025
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. PARTNER LEDGER STRIP */}
        <section className="relative z-20 w-full py-10 border-y border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0D0C] overflow-hidden">
          <div className="max-w-[1220px] mx-auto px-4 sm:px-6 mb-6 flex items-center justify-between">
            <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
              Who We Worked With
            </span>
            <span className="font-mono-tech text-[10.5px] font-bold text-[#47A24A] uppercase">
              6+ Featured Partners
            </span>
          </div>

          <div className="relative w-full overflow-hidden">
            <div className="animate-marquee flex items-center gap-5">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  className="w-[165px] h-[72px] rounded-xl bg-white border border-black/10 flex items-center justify-center p-3.5 shrink-0 hover:border-[#47A24A] transition-all"
                >
                  <img src={logo.src} alt={logo.name} className="max-w-full max-h-[44px] object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. BUILT WITH PURPOSE */}
        <PortfolioShowcase />

        {/* 4. WHY CHOOSE US + TELEMETRY */}
        <WhyChooseUs />

        {/* 5. SCALABLE SOLUTIONS PROCESS */}
        <ScalableProcess />

        {/* 6. CONSULTANCY CREATIVE PACKAGE */}
        <ConsultancyHighlight />

        {/* 7. LATEST STORIES (MAGAZINE 1 + 2 LAYOUT) */}
        <section className="relative z-20 w-full py-16 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#0B0D0C] border-b border-black/10 dark:border-white/10">
          <div className="max-w-[1220px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-black/10 dark:border-white/10">
              <div>
                <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-[#47A24A] uppercase">
                  06 // JOURNAL & INSIGHTS
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2">
                  Latest <span className="font-editorial italic font-normal text-[#47A24A]">Stories</span>
                </h2>
              </div>

              <Link
                to="/blog"
                className="inline-flex items-center gap-2 self-start sm:self-auto px-5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 hover:border-[#47A24A] font-bold text-xs uppercase tracking-wider transition-all"
              >
                <span>Explore More</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Lead Article */}
              <Link
                to={`/blog/${leadPost.slug}`}
                className="lg:col-span-6 group surface-card rounded-2xl overflow-hidden hover:border-[#47A24A] flex flex-col justify-between transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={leadPost.imageUrl}
                    alt={leadPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded bg-[#47A24A] text-white text-[10px] font-bold uppercase mb-3">
                      {leadPost.category} · {leadPost.readingTime}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug mb-2 group-hover:text-[#47A24A] transition-colors">
                      {leadPost.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">{leadPost.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-black/10 dark:border-white/10 text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="font-semibold text-[#111311] dark:text-white">{leadPost.author}</span>
                    <span>{leadPost.publishedDate}</span>
                  </div>
                </div>
              </Link>

              {/* Secondary Stacked */}
              <div className="lg:col-span-6 flex flex-col gap-6">
                {secondaryPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    className="group surface-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:border-[#47A24A] transition-all flex-1"
                  >
                    <div className="sm:w-44 aspect-[16/10] sm:aspect-auto rounded-xl overflow-hidden shrink-0 bg-neutral-900">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-col justify-between flex-1">
                      <div>
                        <span className="font-mono-tech text-[10px] font-bold uppercase text-[#47A24A]">
                          {post.category}
                        </span>
                        <h3 className="font-display text-lg font-bold leading-snug mt-1 mb-2 group-hover:text-[#47A24A] transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-3 mt-3 border-t border-black/10 dark:border-white/10 text-[11px] text-neutral-500">
                        <span className="font-semibold text-neutral-800 dark:text-neutral-200">{post.author}</span>
                        <span>{post.publishedDate}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. TESTIMONIALS */}
        <TestimonialsSection />

        {/* 9. CONTACT */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
