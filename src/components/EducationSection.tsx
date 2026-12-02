import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, School, BookOpen } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-16 md:py-24 border-b border-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400 mb-1">
              Academic Background
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
              Education &amp; Qualifications
            </h2>
          </div>
          <div className="mt-2 md:mt-0 text-xs text-slate-400">
            Strong analytical foundations in Computer Science and Mathematics
          </div>
        </div>

        {/* Education Timeline Cards */}
        <div className="space-y-6">
          {EDUCATION.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl transition-all hover:border-slate-700"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                      {idx === 0 ? (
                        <GraduationCap className="w-5 h-5" />
                      ) : idx === 1 ? (
                        <BookOpen className="w-5 h-5" />
                      ) : (
                        <School className="w-5 h-5" />
                      )}
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-100">
                        {edu.degree}
                      </h3>
                      <div className="text-sm font-medium text-slate-300">
                        {edu.institution}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Score & Timeline (Zero-Pill, tabular numbers) */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="tabular-nums">{edu.timeline}</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-700">·</span>
                  <span className="flex items-center gap-1.5 text-cyan-300 font-semibold text-sm">
                    <Award className="w-4 h-4 text-cyan-400" />
                    <span>{edu.gradeLabel}: <span className="tabular-nums font-mono">{edu.grade}</span></span>
                  </span>
                </div>
              </div>

              {/* Coursework & Context */}
              <div className="mt-4 pt-1 text-xs sm:text-sm text-slate-400 leading-relaxed">
                <p>{edu.notes}</p>
              </div>

              {edu.location && (
                <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{edu.location}</span>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
