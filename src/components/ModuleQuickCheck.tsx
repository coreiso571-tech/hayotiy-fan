import { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { ModuleInteractiveCheck } from '../data/lessonsData';
import { SubjectId } from '../types/app';

interface ModuleQuickCheckProps {
  moduleId: string;
  subjectId: SubjectId;
  check: ModuleInteractiveCheck;
}

const ACCENT_STYLES: Record<
  SubjectId,
  {
    text: string;
    selected: string;
    button: string;
  }
> = {
  math: {
    text: 'text-indigo-400',
    selected: 'border-indigo-400/80 bg-indigo-500/15 text-[#F8FAFC]',
    button: 'bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)]',
  },
  physics: {
    text: 'text-cyan-400',
    selected: 'border-cyan-400/80 bg-cyan-500/15 text-[#F8FAFC]',
    button: 'bg-cyan-600 hover:bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]',
  },
  english: {
    text: 'text-amber-400',
    selected: 'border-amber-400/80 bg-amber-500/15 text-[#F8FAFC]',
    button: 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]',
  },
  cs: {
    text: 'text-emerald-400',
    selected: 'border-emerald-400/80 bg-emerald-500/15 text-[#F8FAFC]',
    button: 'bg-emerald-600 hover:bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]',
  },
  astronomy: {
    text: 'text-purple-400',
    selected: 'border-purple-400/80 bg-purple-500/15 text-[#F8FAFC]',
    button: 'bg-purple-600 hover:bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]',
  },
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function ModuleQuickCheck({ moduleId, subjectId, check }: ModuleQuickCheckProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setSelectedIdx(null);
    setChecked(false);
  }, [moduleId]);

  const accent = ACCENT_STYLES[subjectId];
  const isCorrect = checked && selectedIdx === check.correctIndex;

  const handleReset = () => {
    setSelectedIdx(null);
    setChecked(false);
  };

  return (
    <section className="bg-slate-900/75 backdrop-blur-md border border-slate-800 rounded-2xl p-6 sm:p-7">
      <div className="flex items-center gap-2 text-xs font-semibold">
        <HelpCircle className={`w-4 h-4 ${accent.text}`} aria-hidden="true" />
        <span className={accent.text}>Interaktiv tezkor savol</span>
      </div>

      <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC] mt-1.5">
        {check.title}
      </h3>

      <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">{check.scenario}</p>

      <p className="text-sm sm:text-base font-semibold text-[#F8FAFC] mt-4">{check.question}</p>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {check.options.map((option, idx) => {
          const isSelected = selectedIdx === idx;
          let optionClass =
            'border-slate-800 bg-[#070B14]/70 text-[#94A3B8] hover:border-slate-700 hover:text-[#F8FAFC]';

          if (checked) {
            if (idx === check.correctIndex) {
              optionClass = 'border-emerald-500/70 bg-emerald-500/15 text-emerald-100';
            } else if (isSelected && idx !== check.correctIndex) {
              optionClass = 'border-rose-500/70 bg-rose-500/15 text-rose-100';
            } else {
              optionClass = 'border-slate-800/70 bg-[#070B14]/40 text-slate-500';
            }
          } else if (isSelected) {
            optionClass = accent.selected;
          }

          return (
            <button
              key={option}
              type="button"
              disabled={checked}
              onClick={() => setSelectedIdx(idx)}
              className={`cursor-pointer disabled:cursor-default text-left p-3.5 rounded-xl border transition-all duration-150 flex items-start gap-3 ${optionClass}`}
            >
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-slate-900/90 border border-slate-700/80 shrink-0 mt-0.5">
                {OPTION_LETTERS[idx]}
              </span>
              <span className="text-sm leading-snug">{option}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {!checked ? (
          <button
            type="button"
            disabled={selectedIdx === null}
            onClick={() => setChecked(true)}
            className={`cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all ${accent.button}`}
          >
            Javobni tekshirish
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-700 bg-slate-950/70 hover:border-slate-500 text-xs sm:text-sm font-semibold text-[#F8FAFC] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Qayta sinab ko'rish
          </button>
        )}
      </div>

      {checked && (
        <div
          className={`mt-4 p-4 rounded-xl border text-sm leading-relaxed flex items-start gap-3 ${
            isCorrect
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-100'
          }`}
        >
          {isCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <p className="font-semibold">
              {isCorrect
                ? "To'g'ri topdingiz! Mavzuni a'lo tushungansiz."
                : "Biroz adashdingiz, ammo tushunish eng muhimi:"}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#F8FAFC]/90">{check.explanation}</p>
          </div>
        </div>
      )}
    </section>
  );
}
