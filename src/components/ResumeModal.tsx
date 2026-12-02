import React from 'react';
import { X, Printer, Download, Mail, Phone, ExternalLink, Award, Briefcase, GraduationCap, Code } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION, EXPERIENCE, PROJECTS, CERTIFICATES, EXTRACURRICULARS } from '../data/portfolioData';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [photo, setPhoto] = React.useState<string | null>(() => {
    return localStorage.getItem('portfolio_user_real_photo');
  });

  React.useEffect(() => {
    const handleUpdate = () => {
      setPhoto(localStorage.getItem('portfolio_user_real_photo'));
    };
    window.addEventListener('portfolio_photo_changed', handleUpdate);
    return () => window.removeEventListener('portfolio_photo_changed', handleUpdate);
  }, []);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto no-print">
      <div className="relative w-full max-w-4xl bg-white text-slate-900 rounded-xl shadow-2xl overflow-hidden my-4">
        
        {/* Modal Action Bar (Hidden when printing) */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-slate-900 text-slate-100 border-b border-slate-800 no-print">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-200">
              Curriculum Vitae · Immadisetty Bheeshma Venkata Kowshik
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-medium transition-colors cursor-pointer"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close resume preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Sheet Body */}
        <div className="p-8 sm:p-12 max-h-[85vh] overflow-y-auto bg-white font-sans text-slate-900">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-300">
            <div className="text-center sm:text-left space-y-1.5 flex-1">
              <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-slate-900">
                {PERSONAL_INFO.fullName}
              </h1>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-slate-700 font-mono">
                <span className="flex items-center gap-1">
                  <span>Phone:</span>
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:underline text-slate-900 font-semibold">
                    {PERSONAL_INFO.phone}
                  </a>
                </span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="flex items-center gap-1">
                  <span>Email:</span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline text-slate-900 font-semibold">
                    {PERSONAL_INFO.email}
                  </a>
                </span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="flex items-center gap-1">
                  <span>LinkedIn:</span>
                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:underline text-blue-700 font-semibold">
                    {PERSONAL_INFO.linkedinDisplay}
                  </a>
                </span>
              </div>
            </div>

            {photo && (
              <div className="w-20 h-20 rounded-xl overflow-hidden border border-slate-300 shadow-sm shrink-0">
                <img
                  src={photo}
                  alt={PERSONAL_INFO.fullName}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            )}
          </div>

          {/* Education */}
          <section className="py-4 border-b border-slate-200">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-serif mb-3">
              Education
            </h2>
            <div className="space-y-3 text-xs">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-slate-900 text-[13px]">{edu.degree}</div>
                    <div className="text-slate-700">{edu.institution}</div>
                  </div>
                  <div className="text-right shrink-0 ml-4 font-mono">
                    <div className="text-slate-600">{edu.timeline}</div>
                    <div className="font-semibold text-slate-900">{edu.gradeLabel}: {edu.grade}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="py-4 border-b border-slate-200">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-serif mb-2.5">
              Technical Skills
            </h2>
            <ul className="text-xs text-slate-800 space-y-1.5 list-disc pl-4 marker:text-slate-500">
              <li>
                <strong className="font-semibold text-slate-900">Programming:</strong> Python, Basics of Java
              </li>
              <li>
                <strong className="font-semibold text-slate-900">Web Development:</strong> HTML/CSS, JavaScript, ReactJS, NodeJS
              </li>
              <li>
                <strong className="font-semibold text-slate-900">Data Base:</strong> SQL (MySQL)
              </li>
              <li>
                <strong className="font-semibold text-slate-900">Tools &amp; Platforms:</strong> VSCode, Microsoft Office (PowerPoint, Word, Excel)
              </li>
              <li>
                <strong className="font-semibold text-slate-900">Soft Skills:</strong> Time Management, Problem-solving, Leadership
              </li>
            </ul>
          </section>

          {/* Projects */}
          <section className="py-4 border-b border-slate-200">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-serif mb-3">
              Projects
            </h2>
            <div className="space-y-4 text-xs">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline">
                    <div className="font-bold text-slate-900 text-[13px]">{proj.title}</div>
                    <div className="text-slate-600 font-mono shrink-0 ml-3">{proj.year}</div>
                  </div>
                  <div className="text-slate-600 italic mt-0.5">
                    Tools Used: {proj.tools.join(', ')}
                  </div>
                  <p className="text-slate-700 mt-1 leading-relaxed text-justify">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="py-4 border-b border-slate-200">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-serif mb-3">
              Experience
            </h2>
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="text-xs">
                <div className="flex justify-between items-baseline">
                  <div className="font-bold text-slate-900 text-[13px]">{exp.company}</div>
                  <div className="text-slate-600 font-mono">{exp.year}</div>
                </div>
                <div className="text-slate-800 font-semibold italic mb-1.5">{exp.role}</div>
                <ul className="list-disc pl-4 space-y-1 text-slate-700 marker:text-slate-500">
                  {exp.responsibilities.map((bullet, i) => (
                    <li key={i} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Certificates */}
          <section className="py-4 border-b border-slate-200">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-serif mb-2">
              Certificates
            </h2>
            <ul className="text-xs text-slate-800 space-y-1 list-disc pl-4 marker:text-slate-500">
              {CERTIFICATES.map((cert) => (
                <li key={cert.id}>
                  <strong className="text-slate-900">{cert.name}</strong> – {cert.issuer}
                </li>
              ))}
            </ul>
          </section>

          {/* Extra Curricular Activities */}
          <section className="pt-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-serif mb-2">
              Extra Curricular Activities
            </h2>
            <ul className="text-xs text-slate-800 space-y-1.5 list-disc pl-4 marker:text-slate-500">
              {EXTRACURRICULARS.map((extra, idx) => (
                <li key={idx} className="leading-relaxed">
                  {extra.description}
                </li>
              ))}
            </ul>
          </section>

        </div>
      </div>
    </div>
  );
};
