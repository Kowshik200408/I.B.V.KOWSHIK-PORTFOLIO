import React, { useState } from 'react';
import { Code, Globe, Cpu, Wrench, CheckCircle, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState<number>(0);

  const icons = [Code, Globe, Cpu, Wrench];

  return (
    <section id="skills" className="py-16 md:py-24 border-b border-slate-900 bg-slate-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400 mb-1">
              Technical Capabilities
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
              Skills &amp; Technology Stack
            </h2>
          </div>
          <div className="mt-2 md:mt-0 text-xs text-slate-400">
            Grounded in software development, deep learning &amp; database design
          </div>
        </div>

        {/* Category Switcher Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = icons[idx % icons.length];
            const isSelected = selectedCategoryIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => setSelectedCategoryIndex(idx)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-cyan-500/50 bg-cyan-950/20 text-cyan-200 shadow-sm'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                  <span className="text-xs font-semibold text-slate-200 truncate">
                    {cat.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  {cat.skills.length} core competencies
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Category Skill Matrix */}
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-slate-100">
                {SKILL_CATEGORIES[selectedCategoryIndex].category}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {SKILL_CATEGORIES[selectedCategoryIndex].description}
              </p>
            </div>
            <div className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              <span>Production &amp; Research</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SKILL_CATEGORIES[selectedCategoryIndex].skills.map((skill, sIdx) => (
              <div
                key={sIdx}
                className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/50 space-y-2 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-100 font-sans">
                    {skill.name}
                  </span>
                  <span className="text-xs font-mono text-cyan-400">
                    {skill.level}
                  </span>
                </div>

                {/* Sub-tools and libraries (Zero-Pill: unboxed text with separators) */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400 font-mono">
                  {skill.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-slate-400">
                      {tag}{tIdx < skill.tags.length - 1 ? ' ·' : ''}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills & Execution Row */}
        <div className="mt-8 p-6 rounded-2xl border border-slate-800/80 bg-slate-900/40">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Core Engineering &amp; Interpersonal Mindset
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950/40">
              <div className="font-semibold text-slate-200 mb-1">Time Management</div>
              <p className="text-slate-400 leading-relaxed">
                Disciplined project prioritization across semester deadlines, competitive sprints, and development cycles.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950/40">
              <div className="font-semibold text-slate-200 mb-1">Analytical Problem-Solving</div>
              <p className="text-slate-400 leading-relaxed">
                Systematic debugging, algorithmic optimization, and methodical troubleshooting of model weights &amp; web backends.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950/40">
              <div className="font-semibold text-slate-200 mb-1">Collaborative Leadership</div>
              <p className="text-slate-400 leading-relaxed">
                Demonstrated through university cultural event management (Lavaza) and agile teamwork during internship projects.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
