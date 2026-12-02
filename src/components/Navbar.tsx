import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Send, Sun, Moon, Sparkles, Check, ChevronDown, Layers } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTheme, ThemeMode } from '../context/ThemeContext';

interface Props {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<Props> = ({ onOpenResume, onOpenContact }) => {
  const { theme, setTheme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [photo, setPhoto] = useState<string | null>(() => {
    return localStorage.getItem('portfolio_user_real_photo') || '/profile.jpg';
  });

  useEffect(() => {
    const handleUpdate = () => {
      setPhoto(localStorage.getItem('portfolio_user_real_photo') || '/profile.jpg');
    };
    window.addEventListener('portfolio_photo_changed', handleUpdate);
    return () => window.removeEventListener('portfolio_photo_changed', handleUpdate);
  }, []);

  const navLinks = [
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Credentials', href: '#credentials' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const themeOptions: { id: ThemeMode; label: string; desc: string; icon: React.ReactNode }[] = [
    { id: 'aurora', label: 'Aurora Violet', desc: 'Deep plum with violet & rose glow', icon: <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" /> },
    { id: 'mixed', label: 'Mixed Duo-Tone', desc: 'Twilight slate with vibrant accents', icon: <Layers className="w-3.5 h-3.5 text-indigo-400" /> },
    { id: 'light', label: 'Executive Light', desc: 'Crisp high-contrast white', icon: <Sun className="w-3.5 h-3.5 text-amber-500" /> },
    { id: 'dark', label: 'Obsidian Dark', desc: 'Midnight pitch black', icon: <Moon className="w-3.5 h-3.5 text-cyan-400" /> },
    { id: 'emerald', label: 'Cyber Emerald', desc: 'Matrix green terminal', icon: <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> },
  ];

  const getCurrentThemeIcon = () => {
    switch (theme) {
      case 'aurora':
        return <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />;
      case 'mixed':
        return <Layers className="w-3.5 h-3.5 text-indigo-400" />;
      case 'light':
        return <Sun className="w-3.5 h-3.5 text-amber-500" />;
      case 'emerald':
        return <Sparkles className="w-3.5 h-3.5 text-emerald-400" />;
      case 'dark':
      default:
        return <Moon className="w-3.5 h-3.5 text-cyan-400" />;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md border-b transition-colors bg-[var(--bg-page)]/85 border-[var(--border-color)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Zone 1: Single text element wordmark with optional real photo avatar & version tag */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight transition-colors whitespace-nowrap text-[var(--text-main)] hover:text-cyan-400"
          >
            {photo && (
              <div className="w-8 h-8 rounded-full overflow-hidden border border-cyan-400/40 shrink-0">
                <img
                  src={photo}
                  alt={PERSONAL_INFO.shortName}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <span>{PERSONAL_INFO.shortName}</span>
          </a>

          {/* Latest Version Pill */}
          <span className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>v3.0 Aurora Edition</span>
          </span>
        </div>

        {/* Zone 2: Clean navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-muted)]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="hover:text-[var(--text-main)] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme Switcher & Primary actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          
          {/* Modern Theme Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:border-cyan-500/50 transition-colors cursor-pointer"
              title="Change Theme Mode"
            >
              {getCurrentThemeIcon()}
              <span className="capitalize text-[11px] font-mono hidden xl:inline">{theme}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>

            {themeDropdownOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-2xl p-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] border-b border-[var(--border-color)] mb-1">
                  Theme Preset
                </div>
                {themeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setTheme(opt.id);
                      setThemeDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 text-xs rounded-lg transition-colors cursor-pointer text-left ${
                      theme === opt.id
                        ? 'bg-cyan-500/15 text-cyan-400 font-semibold border border-cyan-500/20'
                        : 'text-[var(--text-main)] hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {opt.icon}
                      <div>
                        <div className="font-medium text-xs leading-none">{opt.label}</div>
                        <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{opt.desc}</div>
                      </div>
                    </div>
                    {theme === opt.id && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Action: Resume */}
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:text-cyan-400 hover:border-cyan-500/50 transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>Resume</span>
          </button>
          
          {/* Action: Contact */}
          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-sm transition-all whitespace-nowrap cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Contact</span>
          </button>
        </div>

        {/* Mobile menu and theme buttons */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-main)]"
            title="Toggle theme"
          >
            {getCurrentThemeIcon()}
          </button>

          <button
            onClick={onOpenResume}
            className="p-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-main)] text-xs"
            aria-label="View Resume"
          >
            <FileText className="w-4 h-4 text-cyan-400" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-2.5 text-sm font-medium text-[var(--text-main)]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="px-3 py-2 rounded-lg hover:bg-slate-800/40 hover:text-cyan-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Theme selector in mobile drawer */}
          <div className="pt-2 border-t border-[var(--border-color)]">
            <div className="text-[11px] font-mono text-[var(--text-muted)] mb-2">Switch Theme:</div>
            <div className="grid grid-cols-2 gap-1.5">
              {themeOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setTheme(opt.id);
                  }}
                  className={`py-2 px-2.5 text-[11px] rounded-lg border flex items-center gap-2 ${
                    theme === opt.id
                      ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 font-bold'
                      : 'border-[var(--border-color)] text-[var(--text-muted)]'
                  }`}
                >
                  {opt.icon}
                  <span className="capitalize">{opt.id}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="pt-3 border-t border-[var(--border-color)] flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2 text-xs font-medium border border-[var(--border-color)] rounded-lg text-center text-[var(--text-main)]"
            >
              View Full CV
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="flex-1 py-2 text-xs font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white rounded-lg text-center"
            >
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
