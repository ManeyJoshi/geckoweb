import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Globe } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { TEAM_MEMBERS, TRAINEES } from '../data/siteData';

export default function TeamMemberPage() {
  const { slug } = useParams();
  const allMembers = [...TEAM_MEMBERS, ...TRAINEES];
  const member = allMembers.find((m) => m.slug === slug) || allMembers[0];

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#070807] text-[#111311] dark:text-[#F2F4F2] flex flex-col justify-between transition-colors duration-300">
      <Navbar />

      <main className="flex-1 max-w-[1100px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <Link
          to="/story#team"
          className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#16A34A] dark:text-[#4ADE80] hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Team
        </Link>

        <div className="surface-card grid grid-cols-1 md:grid-cols-12 gap-8 items-start rounded-[32px] p-6 sm:p-10">
          <div className="md:col-span-5">
            <img
              src={member.image}
              alt={member.name}
              className="w-full aspect-[4/5] object-cover object-top rounded-2xl border border-[#16A34A]/30"
            />
          </div>

          <div className="md:col-span-7 space-y-5">
            <div>
              <span className="px-3 py-1 rounded-full bg-[#16A34A]/15 dark:bg-[#4ADE80]/15 text-[#16A34A] dark:text-[#4ADE80] text-[11px] font-bold uppercase tracking-wider">
                {member.tag}
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold mt-3">{member.name}</h1>
              <div className="font-mono-tech text-xs font-bold text-[#16A34A] dark:text-[#4ADE80] uppercase tracking-wider mt-1.5">
                {member.role}
              </div>
            </div>

            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {member.summary}
            </p>

            <div>
              <h3 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
                Core Expertise
              </h3>
              <div className="flex flex-wrap gap-2">
                {member.expertise.map((exp) => (
                  <span
                    key={exp}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#16A34A]/10 dark:bg-[#4ADE80]/15 text-[#16A34A] dark:text-[#4ADE80]"
                  >
                    {exp}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 dark:border-white/10 space-y-2 text-sm">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80]" />
                <a href={`mailto:${member.email}`} className="hover:underline">
                  {member.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80]" />
                <a href={`tel:${member.phone}`} className="hover:underline">
                  {member.phone}
                </a>
              </div>
              {member.socials?.website && member.socials.website !== '#' && (
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80]" />
                  <a
                    href={member.socials.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {member.socials.website}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
