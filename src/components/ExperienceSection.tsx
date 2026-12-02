import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Terminal } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-20 border-b border-slate-900 bg-slate-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400 mb-1">
              Professional Journey
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
              Work Experience &amp; Internships
            </h2>
          </div>
          <div className="mt-2 md:mt-0 text-xs text-slate-400">
            Active industry exposure &amp; software engineering lifecycle
          </div>
        </div>

        {/* Experience Timeline Card */}
        <div className="space-y-6">
          {EXPERIENCE.map((exp, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl transition-all hover:border-slate-700"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                      <Briefcase className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-100">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-semibold text-cyan-400">
                        {exp.company}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Metadata items (Zero-Pill discipline: unboxed text with separators) */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1 text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{exp.duration}</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{exp.location}</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-emerald-400 font-medium">Software Engineering</span>
                </div>
              </div>

              {/* Responsibilities list */}
              <div className="mt-6 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Key Responsibilities &amp; Engineering Contributions
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {exp.responsibilities.map((resp, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Applied */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400 font-semibold mr-1 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Domain Tools &amp; Practices:</span>
                </span>
                {exp.skillsApplied.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-slate-300 font-mono"
                  >
                    {skill}{sIdx < exp.skillsApplied.length - 1 ? ' ·' : ''}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
