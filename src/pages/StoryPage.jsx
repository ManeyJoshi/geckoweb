import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Target, Eye } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhyChooseUs from '../components/WhyChooseUs';
import { TEAM_MEMBERS, TRAINEES } from '../data/siteData';

export default function StoryPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#team') {
      const el = document.getElementById('team');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#070807] text-[#111311] dark:text-[#F2F4F2] flex flex-col justify-between overflow-x-clip transition-colors duration-300">
      <Navbar />

      <main className="relative z-20 flex-1">
        <section className="bg-arch-grid py-14 sm:py-20 px-4 sm:px-6 max-w-[1000px] mx-auto text-center">
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-[#16A34A] dark:text-[#4ADE80] uppercase mb-4 block">
            WHO WE ARE
          </span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[74px] font-extrabold tracking-tight mb-6">
            Our <span className="text-[#16A34A] dark:text-[#4ADE80]">Story</span>
          </h1>
          <blockquote className="text-base sm:text-xl md:text-2xl text-neutral-700 dark:text-neutral-300 font-medium leading-relaxed max-w-4xl mx-auto mb-10">
            “Gecko Works Nepal is a creative digital agency. The business focuses on helping brands build a strong online presence and grow their visibility through digital design and marketing solutions. We operate as a partnership with a handful of team members and describe ourselves as empowering brands and creating impact.”
          </blockquote>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-950 dark:bg-[#22C55E] hover:bg-[#16A34A] dark:hover:bg-[#4ADE80] text-white dark:text-black font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all"
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#team"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white dark:bg-[#0B100D] border border-black/15 dark:border-white/15 hover:border-[#16A34A] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all"
            >
              <span>MEET THE TEAM</span>
            </a>
          </div>
        </section>

        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold">
              Our Identity, Vision and Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="surface-card rounded-[28px] p-8">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold tracking-[0.18em] text-[#16A34A] dark:text-[#4ADE80] uppercase mb-4">
                <Target className="w-4 h-4" />
                <span>THE MISSION</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold mb-3">
                Purpose Over Pixels
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                We empower Nepalese businesses by bridging the gap between local ambition and global digital standards. Every project is crafted to ensure your brand stands out and scales.
              </p>
            </div>

            <div className="surface-card rounded-[28px] p-8">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold tracking-[0.18em] text-[#16A34A] dark:text-[#4ADE80] uppercase mb-4">
                <Eye className="w-4 h-4" />
                <span>THE VISION</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold mb-3">
                Leading Transformation
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                To become Nepal's most trusted engine for digital growth. We envision a future where high-performance e-commerce and bespoke web solutions are the standard for every startup.
              </p>
            </div>
          </div>
        </section>

        <WhyChooseUs />

        <section id="team" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto">
          <div className="mb-12">
            <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-[#16A34A] dark:text-[#4ADE80] uppercase">
              THE BUILDERS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2">
              Our <span className="text-[#16A34A] dark:text-[#4ADE80]">Leadership.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {TEAM_MEMBERS.map((member) => (
              <Link
                key={member.slug}
                to={`/teams/${member.slug}`}
                className="group surface-card rounded-[26px] overflow-hidden hover:border-[#16A34A] dark:hover:border-[#4ADE80] transition-all flex flex-col"
              >
                <div className="relative h-72 overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-black/80 text-[#4ADE80] text-[10px] font-bold uppercase tracking-wider">
                    {member.tag}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold group-hover:text-[#16A34A] dark:group-hover:text-[#4ADE80] transition-colors">
                      {member.name}
                    </h3>
                    <div className="font-mono-tech text-[11px] font-bold text-[#16A34A] dark:text-[#4ADE80] uppercase tracking-wider mt-1 mb-4">
                      {member.role}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-neutral-100 dark:bg-white/5 border border-black/10 dark:border-white/10"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
              Meet Our <span className="text-[#16A34A] dark:text-[#4ADE80]">Trainees.</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mt-2">
              The next generation of creative minds and digital innovators growing with Gecko Works.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRAINEES.map((member) => (
              <Link
                key={member.slug}
                to={`/teams/${member.slug}`}
                className="group surface-card rounded-[26px] overflow-hidden hover:border-[#16A34A] dark:hover:border-[#4ADE80] transition-all flex flex-col"
              >
                <div className="relative h-72 overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold group-hover:text-[#16A34A] dark:group-hover:text-[#4ADE80] transition-colors">
                    {member.name}
                  </h3>
                  <div className="font-mono-tech text-[11px] font-bold text-[#16A34A] dark:text-[#4ADE80] uppercase tracking-wider mt-1 mb-4">
                    {member.role}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-neutral-100 dark:bg-white/5 border border-black/10 dark:border-white/10"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
