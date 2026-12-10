import { Fragment, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  FlaskConical,
  Sigma,
  Volume2,
} from 'lucide-react';
import { ProgressState, SubjectId } from '../types/app';
import { SUBJECT_LESSONS } from '../data/lessonsData';
import { PRACTICE_PROBLEMS } from '../data/practiceProblemsData';
import { CompoundInterestLab } from './simulators/CompoundInterestLab';
import { BrakingDistanceLab } from './simulators/BrakingDistanceLab';
import { EnglishRealLifeLab } from './simulators/EnglishRealLifeLab';
import { InformaticsSecurityLab } from './simulators/InformaticsSecurityLab';
import { AstronomySpaceLab } from './simulators/AstronomySpaceLab';
import { ModuleQuickCheck } from './ModuleQuickCheck';

interface LearnSectionProps {
  selectedSubject: SubjectId | null;
  onSelectSubject: (subject: SubjectId | null) => void;
  onGoToPractice: (subject: SubjectId) => void;
  progress: ProgressState;
}

const SUBJECT_ORDER: SubjectId[] = ['math', 'physics', 'english', 'cs', 'astronomy'];

const QUICK_NAV_STYLES: Record<SubjectId, string> = {
  math: 'text-indigo-400 hover:text-indigo-300 decoration-indigo-400/80 hover:drop-shadow-[0_0_10px_rgba(99,102,241,0.75)] focus-visible:ring-indigo-400',
  physics:
    'text-cyan-400 hover:text-cyan-300 decoration-cyan-400/80 hover:drop-shadow-[0_0_10px_rgba(6,182,212,0.75)] focus-visible:ring-cyan-400',
  english:
    'text-amber-400 hover:text-amber-300 decoration-amber-400/80 hover:drop-shadow-[0_0_10px_rgba(245,158,11,0.75)] focus-visible:ring-amber-400',
  cs: 'text-emerald-400 hover:text-emerald-300 decoration-emerald-400/80 hover:drop-shadow-[0_0_10px_rgba(16,185,129,0.75)] focus-visible:ring-emerald-400',
  astronomy:
    'text-purple-400 hover:text-purple-300 decoration-purple-400/80 hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.75)] focus-visible:ring-purple-400',
};

export function LearnSection({
  selectedSubject,
  onSelectSubject,
  onGoToPractice,
  progress,
}: LearnSectionProps) {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);

  // Reset to Module 1 whenever a new subject is opened
  useEffect(() => {
    setActiveModuleIndex(0);
  }, [selectedSubject]);

  const getSubjectSolvedCount = (subjectId: SubjectId) => {
    const subjectProblems = PRACTICE_PROBLEMS.filter((p) => p.subjectId === subjectId);
    const solved = subjectProblems.filter((p) =>
      progress.solvedProblemIds.includes(p.id)
    ).length;
    return { solved, total: subjectProblems.length };
  };

  const handleSelectModule = (index: number) => {
    setActiveModuleIndex(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Subject Detail View with 5 Interactive Modules
  if (selectedSubject) {
    const lesson = SUBJECT_LESSONS[selectedSubject];
    const stats = getSubjectSolvedCount(selectedSubject);
    const activeModule = lesson.modules[activeModuleIndex] ?? lesson.modules[0];
    const hasSimulator = activeModule.labType !== 'quick-check';

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-9">
        {/* Top Back Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => onSelectSubject(null)}
            className="cursor-pointer inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Barcha 5 ta fanga qaytish
          </button>

          <div className="flex items-center gap-2.5 text-xs font-mono text-[#94A3B8] tabular-nums">
            <span className={`${lesson.accentTextClass} font-semibold`}>{lesson.name}</span>
            <span aria-hidden="true">·</span>
            <span>
              {activeModule.order} / {lesson.modules.length}-bo'lim
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Misollar: {stats.solved}/{stats.total}
            </span>
          </div>
        </div>

        {/* Mobile & Tablet Horizontal Scrollable 5-Module Tabs */}
        <div className="lg:hidden mb-6">
          <p className="text-xs font-semibold text-[#94A3B8] mb-2.5">
            {lesson.name} bo'limlari (5 ta mavzu):
          </p>
          <div
            role="tablist"
            aria-label={`${lesson.name} bo'limlari`}
            className="flex items-stretch gap-2.5 overflow-x-auto pb-2.5 -mx-1 px-1"
          >
            {lesson.modules.map((mod, idx) => {
              const isActive = idx === activeModuleIndex;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectModule(idx)}
                  className={`cursor-pointer shrink-0 whitespace-nowrap flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    isActive
                      ? lesson.activeTabClass
                      : 'bg-slate-900/75 border-slate-800 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-700'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md border ${
                      isActive
                        ? lesson.activeBadgeClass
                        : 'bg-slate-950/70 text-slate-400 border-slate-800'
                    }`}
                  >
                    0{mod.order}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold">{mod.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Two-Column Layout: Left 5-Module Sidebar + Right Lesson Content */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-7 items-start">
          {/* Left Sticky Sidebar (Desktop) */}
          <aside
            aria-label={`${lesson.name} mavzulari ro'yxati`}
            className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24"
          >
            <div className="bg-slate-900/75 backdrop-blur-md border border-slate-800 rounded-2xl p-4">
              <div className="px-2 pb-3.5 mb-3 border-b border-slate-800/90 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className={`w-4 h-4 ${lesson.accentTextClass}`} aria-hidden="true" />
                  <span className="font-display text-sm font-bold text-[#F8FAFC]">
                    {lesson.name}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#94A3B8]">5 ta bo'lim</span>
              </div>

              <nav role="tablist" aria-orientation="vertical" className="space-y-2">
                {lesson.modules.map((mod, idx) => {
                  const isActive = idx === activeModuleIndex;
                  const modHasLab = mod.labType !== 'quick-check';

                  return (
                    <button
                      key={mod.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectModule(idx)}
                      className={`cursor-pointer w-full text-left p-3.5 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                        isActive
                          ? lesson.activeTabClass
                          : 'bg-[#070B14]/55 border-slate-800/80 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-700 hover:bg-slate-900/90'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                            isActive
                              ? lesson.activeBadgeClass
                              : 'bg-slate-900/80 text-slate-400 border-slate-800'
                          }`}
                        >
                          {mod.order}-bo'lim
                        </span>
                        {modHasLab && (
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-semibold ${
                              isActive ? lesson.accentTextClass : 'text-slate-500'
                            }`}
                          >
                            <FlaskConical className="w-3 h-3" aria-hidden="true" />
                            Lab
                          </span>
                        )}
                      </div>

                      <p
                        className={`font-display text-sm font-bold mt-2 leading-snug ${
                          isActive ? 'text-[#F8FAFC]' : 'text-slate-200'
                        }`}
                      >
                        {mod.title}
                      </p>
                      <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                        {mod.shortSubtitle}
                      </p>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Main Lesson Content */}
          <div className="lg:col-span-8 xl:col-span-9 min-w-0 space-y-7">
            {/* 1. Plain-Language Explanation + 3 Real-Life Examples + Key Formula/Rule */}
            <section className="bg-slate-900/75 backdrop-blur-md border border-slate-800 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#94A3B8]">
                <Compass className={`w-4 h-4 ${lesson.accentTextClass}`} aria-hidden="true" />
                <span className={`${lesson.accentTextClass} font-semibold`}>{lesson.name}</span>
                <span aria-hidden="true">·</span>
                <span>{activeModule.order}-bo'lim</span>
                {hasSimulator && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className={lesson.accentTextClass}>Jonli simulyator bilan</span>
                  </>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F8FAFC] mt-2.5 leading-tight">
                {activeModule.title}
              </h1>

              <p className="text-sm sm:text-base text-[#94A3B8] mt-3 leading-relaxed">
                {activeModule.simpleExplanation}
              </p>

              {/* "Bu hayotda nima uchun kerak?" — 3 Real-Life Examples */}
              <div className="mt-6 pt-6 border-t border-slate-800/90">
                <p className="text-xs font-semibold text-[#F8FAFC] mb-1">
                  Bu hayotda nima uchun kerak?
                </p>
                <p className="text-xs sm:text-sm text-[#94A3B8] mb-4">
                  {activeModule.whyNeededQuestion}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activeModule.realLifeExamples.map((example, idx) => (
                    <div
                      key={example.title}
                      className="p-4 rounded-xl bg-[#070B14]/75 border border-slate-800/90"
                    >
                      <span
                        className={`font-mono text-xs font-semibold ${lesson.accentTextClass}`}
                      >
                        0{idx + 1}
                      </span>
                      <h2 className="font-display text-sm font-bold text-[#F8FAFC] mt-1.5">
                        {example.title}
                      </h2>
                      <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                        {example.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Formula or Rule */}
              <div className={`mt-6 p-5 rounded-xl border ${lesson.formulaBorderClass}`}>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <Sigma className={`w-4 h-4 ${lesson.accentTextClass}`} aria-hidden="true" />
                  <span className={lesson.accentTextClass}>{activeModule.formulaCard.label}</span>
                </div>
                <p className="font-mono text-base sm:text-lg font-bold text-[#F8FAFC] mt-2 break-words">
                  {activeModule.formulaCard.expression}
                </p>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-2 leading-relaxed">
                  {activeModule.formulaCard.breakdown}
                </p>
              </div>
            </section>

            {/* 2. Interactive Simulator OR Interactive Quick Example */}
            <section aria-label={`${activeModule.title} amaliy qismi`}>
              {activeModule.labType === 'math-compound' && <CompoundInterestLab hideQuiz />}
              {activeModule.labType === 'physics-braking' && <BrakingDistanceLab hideQuiz />}
              {activeModule.labType === 'english-airport' && (
                <EnglishRealLifeLab hideQuiz lockedScenario="airport" />
              )}
              {activeModule.labType === 'english-interview' && (
                <EnglishRealLifeLab hideQuiz lockedScenario="interview" />
              )}
              {activeModule.labType === 'english-cafe' && (
                <EnglishRealLifeLab hideQuiz lockedScenario="cafe" />
              )}
              {activeModule.labType === 'cs-password' && (
                <InformaticsSecurityLab key="cs-password" hideQuiz mode="password" />
              )}
              {activeModule.labType === 'cs-binary' && (
                <InformaticsSecurityLab key="cs-binary" hideQuiz mode="binary" />
              )}
              {activeModule.labType === 'astronomy-space' && <AstronomySpaceLab hideQuiz />}
              {activeModule.labType === 'quick-check' && activeModule.quickCheck && (
                <ModuleQuickCheck
                  moduleId={activeModule.id}
                  subjectId={selectedSubject}
                  check={activeModule.quickCheck}
                />
              )}
            </section>

            {/* 3. Prev / Next Module Stepper */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={activeModuleIndex === 0}
                onClick={() => handleSelectModule(activeModuleIndex - 1)}
                className="cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/75 hover:border-slate-700 text-xs sm:text-sm font-semibold text-[#F8FAFC] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                Oldingi bo'lim
              </button>

              <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                {activeModule.order} / {lesson.modules.length}
              </span>

              <button
                type="button"
                disabled={activeModuleIndex === lesson.modules.length - 1}
                onClick={() => handleSelectModule(activeModuleIndex + 1)}
                className="cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/75 hover:border-slate-700 text-xs sm:text-sm font-semibold text-[#F8FAFC] transition-colors"
              >
                Keyingi bo'lim
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* 4. End-of-Lesson CTA: Misollar yechishga o'tish */}
            <section className="bg-slate-900/75 backdrop-blur-md border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="text-xs font-medium text-[#94A3B8]">
                  Nazariya va tajribani sinab ko'rdingiz — endi bilimingizni mustahkamlang
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC] mt-1">
                  {lesson.name} bo'yicha hayotiy misollarni yeching (+25 XP)
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onGoToPractice(selectedSubject)}
                className="cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-[0_0_24px_rgba(99,102,241,0.35)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <span>Misollar yechishga o'tish</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </section>
          </div>
        </div>
      </div>
    );
  }

  // Overview: 5 Subject Bento Grid
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <section className="max-w-3xl">
        <nav
          aria-label="Fanlarga tezkor o'tish"
          className="flex flex-wrap items-center gap-y-1.5 gap-x-1.5 text-xs sm:text-sm font-semibold text-[#94A3B8]"
        >
          {SUBJECT_ORDER.map((id, idx) => {
            const lesson = SUBJECT_LESSONS[id];
            return (
              <Fragment key={id}>
                <button
                  type="button"
                  onClick={() => onSelectSubject(id)}
                  className={`cursor-pointer px-1.5 py-0.5 rounded-md hover:bg-slate-800/65 hover:underline underline-offset-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 ${QUICK_NAV_STYLES[id]}`}
                >
                  {lesson.name}
                </button>
                {idx < SUBJECT_ORDER.length - 1 && (
                  <span className="text-slate-600 select-none" aria-hidden="true">
                    ·
                  </span>
                )}
              </Fragment>
            );
          })}
        </nav>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F8FAFC] mt-3 leading-[1.12]">
          Maktab fanlarini real hayot orqali kashf eting
        </h1>

        <p className="text-base sm:text-lg text-[#94A3B8] mt-4 leading-relaxed max-w-2xl">
          Quyidagi 5 ta fandan birini tanlang: har bir fan ichida 5 ta hayotiy bo'lim, asosiy
          formulalar, real misollar va jonli interaktiv laboratoriyalar kutmoqda.
        </p>
      </section>

      {/* 5 Subject Cards Bento Grid */}
      <section aria-label="5 ta fan ro'yxati" className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5">
        {SUBJECT_ORDER.map((id) => {
          const lesson = SUBJECT_LESSONS[id];
          const stats = getSubjectSolvedCount(id);
          const allDone = stats.solved === stats.total && stats.total > 0;

          const colSpanClass =
            id === 'math'
              ? 'md:col-span-7'
              : id === 'physics'
              ? 'md:col-span-5'
              : 'md:col-span-4';

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectSubject(id)}
              className={`${colSpanClass} cursor-pointer group text-left bg-slate-900/75 backdrop-blur-md border border-slate-800 ${lesson.accentBorderHover} ${lesson.accentGlowHover} rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-semibold ${lesson.accentTextClass}`}>
                    {lesson.name} · {lesson.modules.length} bo'lim
                  </span>
                  {allDone ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Barchasi yechildi
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                      {stats.solved}/{stats.total} misol
                    </span>
                  )}
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC] mt-2.5 group-hover:text-white transition-colors">
                  {lesson.labName}
                </h2>

                <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">
                  {lesson.tagline}
                </p>
              </div>

              {/* Clean Domain Preview Strip */}
              <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-end justify-between gap-4">
                {id === 'math' && (
                  <svg viewBox="0 0 220 56" className="w-44 h-12 overflow-visible" aria-hidden="true">
                    <path d="M 4 50 L 210 28" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
                    <path d="M 4 50 C 70 48, 140 36, 210 6" stroke="#6366F1" strokeWidth="2.5" fill="none" />
                    <circle cx="210" cy="6" r="4" fill="#818CF8" />
                  </svg>
                )}
                {id === 'physics' && (
                  <span className="font-mono text-xs text-cyan-300/90">S = v² / (2·μ·g)</span>
                )}
                {id === 'english' && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-300/90">
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    Ovozli talaffuz
                  </span>
                )}
                {id === 'cs' && (
                  <span className="font-mono text-xs text-emerald-400/90">01000001 01001001</span>
                )}
                {id === 'astronomy' && (
                  <span className="font-mono text-xs text-purple-300/90">5 ta sayyora · c</span>
                )}

                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold ${lesson.accentTextClass} whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform`}
                >
                  Darsni ochish
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
