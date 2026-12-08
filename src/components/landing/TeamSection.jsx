import React from 'react';
import { GraduationCap } from 'lucide-react';

export const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Project Coordination',
    role: 'Leadership',
    affiliation: 'Sasnaka Sansada Foundation',
    bio: 'Oversees strategic direction and outreach across all 25 districts.',
  },
  {
    id: 2,
    name: 'Academic Curriculum',
    role: 'Curriculum & Past Papers',
    affiliation: 'Sasnaka Sansada Foundation',
    bio: 'Coordinates marking-scheme analysis, past paper wiwarana, and exam strategy.',
  },
  {
    id: 3,
    name: 'Platform Engineering',
    role: 'Software Architecture',
    affiliation: 'Sasnaka Sansada Foundation',
    bio: 'Builds the interactive exam engine, analytics, and platform infrastructure.',
  },
  {
    id: 4,
    name: 'District Chapters',
    role: 'Student Relations',
    affiliation: 'Sasnaka Sansada Foundation',
    bio: 'Leads regional study circles, student support, and volunteer mentorship.',
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="py-14 sm:py-20 px-4 sm:px-6 md:px-8 bg-white border-t border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-ink tracking-tight">
            Built by Volunteers
          </h2>
          <p className="mt-2.5 text-brand-slate text-sm sm:text-base leading-relaxed">
            University undergraduates, educators, and engineers from Sasnaka Sansada.
          </p>
        </div>

        {/* Minimal 4-Pillar Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between text-left"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-2">
                  {member.role}
                </span>
                <h3 className="mt-1 font-heading font-extrabold text-base sm:text-lg text-brand-ink tracking-tight">
                  {member.name}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                  {member.bio}
                </p>
              </div>
              {member.affiliation && (
                <p className="mt-4 pt-3 border-t border-slate-200/70 text-[11px] text-brand-slate font-semibold flex items-center gap-1.5">
                  <GraduationCap size={13} className="text-sky-2 flex-none" />
                  <span className="truncate">{member.affiliation}</span>
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Volunteer Mentor WhatsApp CTA */}
        <div className="mt-8 sm:mt-10 text-center">
          <p className="text-xs sm:text-sm text-brand-slate">
            Are you a university undergraduate or educator?{' '}
            <a
              href="https://wa.me/94703445342?text=Hi%20Learn-Steer%20Team%2C%20I%20would%20like%20to%20join%20as%20a%20Volunteer%20Mentor!"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-sky-2 hover:text-sky-deep underline transition-colors"
            >
              Join us as a Volunteer Mentor →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
