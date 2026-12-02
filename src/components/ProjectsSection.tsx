import React, { useState } from 'react';
import { Play, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

interface Props {
  onOpenDemo: (type: 'liver' | 'leaf' | 'book') => void;
}

export const ProjectsSection: React.FC<Props> = ({ onOpenDemo }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ai' | 'web'>('all');

  const filteredProjects = PROJECTS.filter((proj) => {
    if (activeFilter === 'all') return true;
    return proj.category === activeFilter;
  });

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header with Segmented Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400 mb-1">
              Engineering Portfolio
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
              Featured Technical Projects
            </h2>
          </div>

          {/* Interactive filter buttons (Allowed per 1.A) */}
          <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl text-xs font-medium self-start md:self-auto">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                activeFilter === 'all'
                  ? 'bg-slate-800 text-cyan-400 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Projects ({PROJECTS.length})
            </button>
            <button
              onClick={() => setActiveFilter('ai')}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                activeFilter === 'ai'
                  ? 'bg-slate-800 text-cyan-400 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              AI &amp; Deep Learning
            </button>
            <button
              onClick={() => setActiveFilter('web')}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                activeFilter === 'web'
                  ? 'bg-slate-800 text-cyan-400 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Full-Stack Web
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-2xl transition-all hover:border-slate-700 grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Image Showcase Half */}
              <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-slate-950 overflow-hidden group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Contrast gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-900/80" />

                {/* Floating badge for year & category */}
                <div className="absolute top-4 left-4 flex items-center gap-2 text-xs font-mono text-slate-300">
                  <span className="px-2.5 py-1 bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-md font-bold text-cyan-400 tabular-nums">
                    {project.year}
                  </span>
                  <span className="px-2.5 py-1 bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-md text-slate-300">
                    {project.category === 'ai' ? 'Deep Learning System' : 'Web Application'}
                  </span>
                </div>
              </div>

              {/* Details & Actions Half */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  {/* Clean unboxed tools list (Zero-Pill rule) */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-cyan-400 font-mono">
                    <span className="text-slate-400 font-sans font-semibold">Tech Stack:</span>
                    {project.tools.map((tool, tIdx) => (
                      <span key={tIdx} className="text-slate-300">
                        {tool}{tIdx < project.tools.length - 1 ? ' ·' : ''}
                      </span>
                    ))}
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight leading-snug">
                    {project.title}
                  </h3>

                  {/* Description Prose */}
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Project Highlights */}
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Technical Highlights
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                      {project.highlights.map((highlight, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex items-start gap-2 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/60"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-400 font-mono">
                    Outcome: <span className="text-slate-200">{project.keyOutcomes}</span>
                  </div>

                  {project.hasInteractiveDemo && (
                    <button
                      onClick={() => onOpenDemo(project.demoType)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg text-xs font-semibold shadow-md transition-all whitespace-nowrap cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Launch Interactive Demo</span>
                    </button>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
