import React, { useState } from 'react';
import { Users, Linkedin, Github, Mail, ExternalLink, GraduationCap, Award, Sparkles } from 'lucide-react';

// Default Team Members placeholder data — ready to be replaced with actual details
export const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'National Project Coordinator',
    role: 'Lead Coordinator',
    category: 'Leadership',
    affiliation: 'Sasnaka Sansada Foundation',
    bio: 'Oversees the strategic direction and community outreach of Learn-Steer across all 25 districts.',
    image: '', // Leave empty to display styled avatar initials
    initials: 'PD',
    linkedin: 'https://linkedin.com',
    email: 'info@sasnaka.org',
  },
  {
    id: 2,
    name: 'Academic Mentor Lead',
    role: 'Curriculum & Past Papers',
    category: 'Academic',
    affiliation: 'University of Colombo (Faculty of Science)',
    bio: 'Coordinates marking scheme analysis, past paper wiwarana, and exam strategy content.',
    image: '',
    initials: 'AM',
    linkedin: 'https://linkedin.com',
    email: 'info@sasnaka.org',
  },
  {
    id: 3,
    name: 'Technical Lead',
    role: 'Software Architect',
    category: 'Engineering',
    affiliation: 'University of Moratuwa (CSE)',
    bio: 'Architects the Learn-Steer interactive exam engine, real-time analytics, and platform infrastructure.',
    image: '',
    initials: 'TL',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    email: 'info@sasnaka.org',
  },
  {
    id: 4,
    name: 'Community & District Coordinator',
    role: 'Student Relations',
    category: 'Community',
    affiliation: 'University of Sri Jayewardenepura',
    bio: 'Manages district study circles, regional student support, and volunteer mentorship programs.',
    image: '',
    initials: 'CC',
    linkedin: 'https://linkedin.com',
    email: 'info@sasnaka.org',
  },
];

const CATEGORIES = ['All', 'Leadership', 'Academic', 'Engineering', 'Community'];

export default function TeamSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredMembers =
    activeCategory === 'All'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.category === activeCategory);

  return (
    <section id="team" className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-white via-[#F8FAFC] to-white border-t border-[#E2E8F0] relative overflow-hidden">
      {/* Decorative ambient background blurs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-sky-1/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-brand-ink text-xs sm:text-sm font-bold mb-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
            <Users className="w-3.5 h-3.5 text-sky-2 flex-none" />
            <span>The Team Behind Learn-Steer</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-5xl text-brand-ink tracking-tight leading-tight">
            Meet the Minds Empowering <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-2 via-sky-deep to-blue-600">
              Sri Lankan Scholars
            </span>
          </h2>

          <p className="mt-3.5 sm:mt-4 text-brand-slate text-sm sm:text-base leading-relaxed font-normal">
            A volunteer-driven initiative powered by university mentors, educators, and engineers from{' '}
            <b className="text-brand-ink font-semibold">Sasnaka Sansada</b> working together to democratize education.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-slate-100/90 backdrop-blur-md border border-[#E2E8F0] max-w-fit mx-auto shadow-xs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-brand-ink text-white shadow-pill-sm scale-[1.02]'
                    : 'text-brand-slate hover:text-brand-ink hover:bg-white/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="card-fill-hover group relative bg-white/90 backdrop-blur-xl rounded-3xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_45px_-10px_rgba(30,120,200,0.2),0_0_25px_rgba(59,169,224,0.1)] hover:border-sky-300/80 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden p-6 text-center"
            >
              {/* Top Accent Line */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-2/40 to-transparent" />

              <div>
                {/* Avatar / Photo Container */}
                <div className="relative mx-auto mb-5 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-slate-100 shadow-sm group-hover:border-sky-2/40 group-hover:shadow-md transition-all duration-300">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-brand-ink via-[#0F2A44] to-sky-deep flex items-center justify-center text-white text-2xl font-extrabold tracking-wide">
                      {member.initials || 'LS'}
                    </div>
                  )}
                </div>

                {/* Name & Role */}
                <h3 className="font-heading font-extrabold text-lg text-brand-ink tracking-tight group-hover:text-sky-2 transition-colors">
                  {member.name}
                </h3>

                <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-1/10 text-sky-deep border border-sky-1/20 text-[11px] font-bold">
                  {member.role}
                </div>

                {/* Affiliation / Institution */}
                {member.affiliation && (
                  <p className="mt-2 text-xs text-brand-slate font-medium flex items-center justify-center gap-1">
                    <GraduationCap size={13} className="text-sky-2 flex-none" />
                    <span className="truncate">{member.affiliation}</span>
                  </p>
                )}

                {/* Bio */}
                <p className="mt-3 text-xs text-brand-slate leading-relaxed font-normal">
                  {member.bio}
                </p>
              </div>

              {/* Social Links Row */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-3">
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} LinkedIn`}
                    className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center text-brand-slate hover:text-sky-2 hover:bg-sky-50 hover:border-sky-2/30 transition-all duration-200"
                  >
                    <Linkedin size={14} />
                  </a>
                )}
                {member.github && (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} GitHub`}
                    className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center text-brand-slate hover:text-brand-ink hover:bg-slate-100 hover:border-slate-300 transition-all duration-200"
                  >
                    <Github size={14} />
                  </a>
                )}
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    aria-label={`Email ${member.name}`}
                    className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center text-brand-slate hover:text-sky-2 hover:bg-sky-50 hover:border-sky-2/30 transition-all duration-200"
                  >
                    <Mail size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Join as Mentor / Contributor Note */}
        <div className="mt-10 sm:mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E2E8F0] shadow-2xs text-xs text-brand-slate">
            <Sparkles size={14} className="text-[#B05E12]" />
            <span>Are you a university undergraduate or educator?</span>
            <a
              href="https://wa.me/94703445342?text=Hi%20Learn-Steer%20Team%2C%20I%20would%20like%20to%20join%20as%20a%20Volunteer%20Mentor!"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-sky-2 hover:text-sky-deep underline transition-colors"
            >
              Join us as a Volunteer Mentor →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
