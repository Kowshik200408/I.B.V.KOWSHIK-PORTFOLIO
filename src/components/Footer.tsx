import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface Props {
  onOpenResume: () => void;
}

export const Footer: React.FC<Props> = ({ onOpenResume }) => {
  return (
    <footer className="py-10 border-t border-slate-900 bg-slate-950 text-xs text-slate-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Quiet single-line copyright */}
        <div>
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.</span>
        </div>

        {/* Center: Clean unboxed links */}
        <div className="flex items-center gap-4 text-slate-400">
          <a href="#experience" className="hover:text-slate-200 transition-colors">Experience</a>
          <span aria-hidden="true" className="text-slate-800">·</span>
          <a href="#projects" className="hover:text-slate-200 transition-colors">Projects</a>
          <span aria-hidden="true" className="text-slate-800">·</span>
          <a href="#skills" className="hover:text-slate-200 transition-colors">Skills</a>
          <span aria-hidden="true" className="text-slate-800">·</span>
          <button
            onClick={onOpenResume}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Curriculum Vitae
          </button>
        </div>

        {/* Right: Academic Affiliation & Latest Version */}
        <div className="flex items-center gap-2 font-mono text-slate-500 text-[11px]">
          <span>Vel Tech CSE '26 · Taslasoft Intern</span>
          <span aria-hidden="true" className="text-slate-800">·</span>
          <span className="text-cyan-400 font-semibold">v3.0 Latest Edition</span>
        </div>

      </div>
    </footer>
  );
};
