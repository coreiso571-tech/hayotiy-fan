import { useEffect, useRef, useState } from 'react';
import { Award, BookOpen, Calculator, Menu, MessageSquare, RotateCcw, X } from 'lucide-react';
import { MainSection, ProgressState } from '../types/app';
import { PRACTICE_PROBLEMS } from '../data/practiceProblemsData';
import { getStudentRank } from '../hooks/useProgress';

interface NavbarProps {
  activeSection: MainSection;
  onSelectSection: (section: MainSection) => void;
  progress: ProgressState;
  onResetProgress: () => void;
}

const MAIN_NAV_ITEMS: { id: MainSection; label: string }[] = [
  { id: 'learn', label: "O'rganish" },
  { id: 'practice', label: 'Misollar yechish' },
  { id: 'ai-chat', label: 'AI ga savollar' },
];

export function Navbar({
  activeSection,
  onSelectSection,
  progress,
  onResetProgress,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [xpPopoverOpen, setXpPopoverOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setXpPopoverOpen(false);
        setConfirmReset(false);
      }
    }
    if (xpPopoverOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [xpPopoverOpen]);

  const totalBuiltIn = PRACTICE_PROBLEMS.length;
  const solvedBuiltIn = PRACTICE_PROBLEMS.filter((p) =>
    progress.solvedProblemIds.includes(p.id)
  ).length;
  const xpPercent = Math.min(100, Math.round((solvedBuiltIn / totalBuiltIn) * 100));

  const getSectionIcon = (id: MainSection) => {
    if (id === 'learn') return <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />;
    if (id === 'practice') return <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />;
    return <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />;
  };

  return (
    <header className="sticky top-0 z-40 bg-[#070B14]/85 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            onSelectSection('learn');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="28" height="28" rx="7" fill="#0F172A" stroke="#334155" strokeWidth="1" />
            <path
              d="M8.5 8.5V19.5M19.5 8.5V19.5M8.5 14H19.5"
              stroke="#F8FAFC"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="19.5" cy="8.5" r="2.3" fill="#6366F1" />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight text-[#F8FAFC]">
            Hayotiy Fan
          </span>
        </button>

        {/* Zone 2: Exactly 3 Main Section Buttons */}
        <nav
          aria-label="Asosiy bo'limlar"
          className="hidden md:flex items-center gap-2 p-1 rounded-xl bg-slate-900/75 border border-slate-800/90"
        >
          {MAIN_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-[0_0_18px_rgba(99,102,241,0.4)]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/70'
                }`}
              >
                {getSectionIcon(item.id)}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Student XP Indicator & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0" ref={popoverRef}>
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setXpPopoverOpen((prev) => !prev);
                setConfirmReset(false);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-900/80 hover:border-amber-500/40 text-xs sm:text-sm font-semibold text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              aria-expanded={xpPopoverOpen}
              aria-label="O'quvchi XP balli va natijalari"
            >
              <Award className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{progress.xp} XP</span>
            </button>

            {xpPopoverOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-[#0F172A]/95 backdrop-blur-xl border border-slate-700/80 rounded-xl shadow-2xl p-5 z-50">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-[#94A3B8]">O'quvchi darajasi</p>
                    <p className="font-display font-semibold text-[#F8FAFC] mt-0.5">
                      {getStudentRank(progress.xp)}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-amber-400 tabular-nums">
                    {progress.xp} XP
                  </span>
                </div>

                <div className="mt-4">
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                      style={{ width: `${xpPercent}%` }}
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-xs text-[#94A3B8]">
                    <span>Yechilgan masalalar</span>
                    <span className="font-mono tabular-nums font-medium text-[#F8FAFC]">
                      {solvedBuiltIn} / {totalBuiltIn}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-[#94A3B8]">
                    <span>AI masalalari</span>
                    <span className="font-mono tabular-nums font-medium text-purple-300">
                      {progress.aiProblemsSolved} ta yechildi
                    </span>
                  </div>
                </div>

                {progress.xp > 0 && (
                  <div className="mt-4 pt-3.5 border-t border-slate-800">
                    {!confirmReset ? (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#94A3B8] hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        Natijalarni tozalash
                      </button>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-rose-400 font-medium">Tozalansinmi?</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setConfirmReset(false)}
                            className="px-2.5 py-1 text-xs font-medium text-[#94A3B8] hover:bg-slate-800 rounded-md"
                          >
                            Yo'q
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onResetProgress();
                              setConfirmReset(false);
                              setXpPopoverOpen(false);
                            }}
                            className="px-2.5 py-1 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-md"
                          >
                            Ha
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-800 bg-slate-900/75 text-[#F8FAFC] hover:bg-slate-800 transition-colors"
            aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobil menyu"
          className="md:hidden border-t border-slate-800/80 bg-[#070B14]/95 backdrop-blur-xl px-4 py-3 space-y-1.5"
        >
          {MAIN_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-[#94A3B8] hover:bg-slate-900 hover:text-[#F8FAFC]'
                }`}
              >
                {getSectionIcon(item.id)}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
