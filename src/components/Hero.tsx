import React, { useState, useRef, useEffect } from 'react';
import { Mail, Phone, ExternalLink, Copy, Check, FileText, ArrowDown, ChevronRight, Briefcase, Upload, Camera, Trash2, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface Props {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<Props> = ({ onOpenResume, onOpenContact }) => {
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [userPhoto, setUserPhoto] = useState<string | null>(() => {
    return localStorage.getItem('portfolio_user_real_photo') || '/profile.jpg';
  });
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Probe for potential static files in public folder if not in localStorage
  useEffect(() => {
    if (userPhoto) return;

    const candidateUrls = [
      '/WhatsApp Image 2026-09-24 at 14.30.17.jpeg',
      '/photo.jpg',
      '/profile.jpg',
      '/user_photo.jpg'
    ];

    candidateUrls.forEach((url) => {
      const img = new Image();
      img.onload = () => {
        setUserPhoto((current) => {
          if (!current) {
            localStorage.setItem('portfolio_user_real_photo', url);
            window.dispatchEvent(new CustomEvent('portfolio_photo_changed', { detail: url }));
            return url;
          }
          return current;
        });
      };
      img.src = url;
    });
  }, [userPhoto]);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setUserPhoto(result);
        localStorage.setItem('portfolio_user_real_photo', result);
        window.dispatchEvent(new CustomEvent('portfolio_photo_changed', { detail: result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleRemovePhoto = () => {
    localStorage.removeItem('portfolio_user_real_photo');
    setUserPhoto('/profile.jpg');
    window.dispatchEvent(new CustomEvent('portfolio_photo_changed', { detail: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-slate-900">
      {/* Subtle ambient lighting */}
      <div className="hero-ambient-glow absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-600/10 via-blue-600/10 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Hidden native file input */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Editorial & Info */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Status Row (Zero-Pill, clean unboxed text) */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5 text-cyan-400 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span>Active Internship at Taslasoft</span>
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Vel Tech CSE Class of 2026</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="tabular-nums">CGPA 8.00</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-100 font-sans leading-[1.1] text-balance">
                Immadisetty <br className="hidden sm:inline" />
                <span className="hero-name-gradient text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-cyan-100 to-cyan-400">
                  Bheeshma Venkata Kowshik
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 font-medium pt-1">
                Software Developer Intern &amp; Artificial Intelligence Practitioner
              </p>
            </div>

            {/* Bio Prose */}
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
              Computer Science and Engineering undergraduate at Vel Tech University (2022–2026) and 
              Software Developer Intern at Taslasoft Private Limited. Focused on creating real-world 
              deep learning diagnostics, automated web platforms, and maintainable backend architectures 
              using Python, React, Flask, and MySQL.
            </p>

            {/* Direct Contact Bar */}
            <div className="pt-1 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-slate-300 font-mono">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-cyan-300 hover:underline">
                  {PERSONAL_INFO.email}
                </a>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  className="p-1 hover:text-white text-slate-500 transition-colors cursor-pointer"
                  title="Copy email"
                >
                  {copiedType === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <span aria-hidden="true" className="text-slate-700 hidden sm:inline">·</span>

              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:text-cyan-300 tabular-nums">
                  {PERSONAL_INFO.phone}
                </a>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  className="p-1 hover:text-white text-slate-500 transition-colors cursor-pointer"
                  title="Copy phone number"
                >
                  {copiedType === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <span aria-hidden="true" className="text-slate-700 hidden sm:inline">·</span>

              <div className="flex items-center gap-1.5">
                <ExternalLink className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-300 hover:underline"
                >
                  {PERSONAL_INFO.linkedinDisplay}
                </a>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-all shadow-md shadow-cyan-950 whitespace-nowrap cursor-pointer"
              >
                <span>Explore Projects</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-lg transition-all whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>View Full Resume</span>
              </button>

              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Contact Details</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Column: User Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              
              {/* Outer card container with single elevation */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative rounded-2xl overflow-hidden border bg-slate-900 shadow-2xl p-2.5 transition-all ${
                  isDragging
                    ? 'border-cyan-400 ring-2 ring-cyan-400/30'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Photo or Upload Box */}
                <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-slate-950 flex flex-col items-center justify-center">
                  
                  {userPhoto ? (
                    <>
                      <img
                        src={userPhoto}
                        alt="Immadisetty Bheeshma Venkata Kowshik"
                        className="w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                      {/* Subtle contrast scrim */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                      
                      {/* Top status indicator: Authentic Photo */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-md text-[11px] font-mono text-emerald-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span>Open to work</span>
                      </div>

                      {/* Photo management buttons */}
                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="px-2 py-1 bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-md text-[11px] font-medium transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
                          title="Change photo"
                        >
                          <Camera className="w-3 h-3 text-cyan-400" />
                          <span>Change</span>
                        </button>
                        <button
                          onClick={handleRemovePhoto}
                          className="p-1 bg-slate-900/90 hover:bg-red-950/80 text-slate-400 hover:text-red-400 border border-slate-700 rounded-md transition-colors cursor-pointer"
                          title="Remove photo"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Floating caption in photo bottom */}
                      <div className="absolute bottom-3 left-3 right-3 text-xs pointer-events-none">
                        <div className="font-semibold text-slate-100">
                          Immadisetty B. V. Kowshik
                        </div>
                        <div className="text-[11px] text-cyan-300 font-mono">
                          Vel Tech CSE · Class of 2026
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Elegant placeholder with direct upload action for user's photo */
                    <div className="p-6 text-center space-y-4 flex flex-col items-center justify-center h-full w-full">
                      <div className="w-20 h-20 rounded-2xl bg-cyan-950/40 border border-cyan-800/40 flex items-center justify-center text-cyan-300 font-serif text-2xl font-bold shadow-inner">
                        IK
                      </div>

                      <div className="space-y-1 max-w-[240px]">
                        <h4 className="text-sm font-bold text-slate-100">
                          Add Your Real Photo
                        </h4>
                        <p className="text-[11px] text-slate-400 leading-normal">
                          Select your uploaded photo (<span className="text-slate-300 font-mono">WhatsApp Image...</span>) or drag &amp; drop it here
                        </p>
                      </div>

                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg text-xs font-semibold shadow-md transition-all cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Select My Photo</span>
                      </button>

                      <div className="text-[10px] text-slate-500 font-mono">
                        No AI alterations · Original photo only
                      </div>
                    </div>
                  )}

                </div>

                {/* Sub-card details */}
                <div className="pt-3 pb-1 px-1 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="font-medium text-slate-200">Taslasoft Pvt. Ltd.</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">Internship (2026)</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Highlight Stats Row (Tabular Figures, Clean Unboxed Layout) */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-100 tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-slate-300">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-500">
                {stat.subtitle}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
