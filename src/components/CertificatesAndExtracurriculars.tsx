import React from 'react';
import { Award, Users, CheckCircle, ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';
import { CERTIFICATES, EXTRACURRICULARS } from '../data/portfolioData';

export const CertificatesAndExtracurriculars: React.FC = () => {
  return (
    <section id="credentials" className="py-16 md:py-24 border-b border-slate-900 bg-slate-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400 mb-1">
              Verified Credentials &amp; Leadership
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
              Certifications &amp; Activities
            </h2>
          </div>
          <div className="mt-2 md:mt-0 text-xs text-slate-400">
            Industry certified fundamentals &amp; active university involvement
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Certifications (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>Industry Certifications</span>
            </div>

            <div className="space-y-4">
              {CERTIFICATES.map((cert) => (
                <div
                  key={cert.id}
                  className="p-5 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 transition-colors shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-100">
                        {cert.name}
                      </h4>
                      <div className="text-xs font-medium text-cyan-400 mt-0.5">
                        {cert.issuer}
                      </div>
                    </div>
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  </div>

                  <p className="text-xs text-slate-400 mt-2">
                    {cert.focusArea}
                  </p>

                  {/* Clean unboxed tags (Zero-Pill) */}
                  <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 font-mono">
                    <span className="text-slate-500 font-sans">Focus:</span>
                    {cert.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="text-slate-300">
                        {skill}{sIdx < cert.skills.length - 1 ? ' ·' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Extra Curriculars & Leadership (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Campus Engagement &amp; Contests</span>
            </div>

            <div className="space-y-4">
              {EXTRACURRICULARS.map((extra, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 transition-colors shadow-lg"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-100">
                        {extra.title}
                      </h4>
                      <div className="text-xs text-cyan-400 font-medium mt-0.5">
                        {extra.organization}
                      </div>
                    </div>
                    <span className="text-xs font-mono text-slate-400 shrink-0">
                      {extra.timeline}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mt-2.5">
                    {extra.description}
                  </p>

                  <div className="mt-3 pt-2 border-t border-slate-800/60 text-xs text-slate-400 font-mono">
                    Role: <span className="text-slate-200">{extra.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
