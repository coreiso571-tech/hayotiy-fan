import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Loader2,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ProgressState, SubjectId } from '../types/app';
import { PRACTICE_PROBLEMS, PracticeProblem } from '../data/practiceProblemsData';

interface PracticeSectionProps {
  initialFilter: SubjectId | 'all';
  onFilterChange: (filter: SubjectId | 'all') => void;
  progress: ProgressState;
  onSolveProblem: (problemId: string, isAiGenerated?: boolean) => boolean;
}

const FILTER_TABS: {
  id: SubjectId | 'all';
  label: string;
  activeClass: string;
}[] = [
  { id: 'all', label: 'Barchasi', activeClass: 'bg-slate-800 text-[#F8FAFC] border-slate-600' },
  {
    id: 'math',
    label: 'Matematika',
    activeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/70',
  },
  {
    id: 'physics',
    label: 'Fizika',
    activeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/70',
  },
  {
    id: 'english',
    label: 'Ingliz tili',
    activeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/70',
  },
  {
    id: 'cs',
    label: 'Informatika',
    activeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/70',
  },
  {
    id: 'astronomy',
    label: 'Astronomiya',
    activeClass: 'bg-purple-500/15 text-purple-300 border-purple-400/70',
  },
];

const SUBJECT_API_NAMES: Record<SubjectId, string> = {
  math: 'Matematika',
  physics: 'Fizika',
  english: 'Ingliz tili',
  cs: 'Informatika',
  astronomy: 'Astronomiya',
};

function getSubjectAccent(subjectId: SubjectId) {
  switch (subjectId) {
    case 'math':
      return { text: 'text-indigo-400', selected: 'border-indigo-500 bg-indigo-500/15', btn: 'bg-indigo-600 hover:bg-indigo-500 text-white' };
    case 'physics':
      return { text: 'text-cyan-400', selected: 'border-cyan-400 bg-cyan-500/15', btn: 'bg-cyan-600 hover:bg-cyan-500 text-white' };
    case 'english':
      return { text: 'text-amber-400', selected: 'border-amber-400 bg-amber-500/15', btn: 'bg-amber-500 hover:bg-amber-400 text-slate-950' };
    case 'cs':
      return { text: 'text-emerald-400', selected: 'border-emerald-400 bg-emerald-500/15', btn: 'bg-emerald-600 hover:bg-emerald-500 text-white' };
    case 'astronomy':
      return { text: 'text-purple-400', selected: 'border-purple-400 bg-purple-500/15', btn: 'bg-purple-600 hover:bg-purple-500 text-white' };
  }
}

export function PracticeSection({
  initialFilter,
  onFilterChange,
  progress,
  onSolveProblem,
}: PracticeSectionProps) {
  const [aiProblems, setAiProblems] = useState<PracticeProblem[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const [selectedMcq, setSelectedMcq] = useState<Record<string, number>>({});
  const [numericInputs, setNumericInputs] = useState<Record<string, string>>({});
  const [checkedStatus, setCheckedStatus] = useState<
    Record<string, 'correct' | 'wrong' | undefined>
  >({});
  const [justAwarded, setJustAwarded] = useState<Record<string, boolean>>({});

  const allProblems = useMemo(
    () => [...aiProblems, ...PRACTICE_PROBLEMS],
    [aiProblems]
  );

  const filteredProblems = useMemo(() => {
    if (initialFilter === 'all') return allProblems;
    return allProblems.filter((p) => p.subjectId === initialFilter);
  }, [allProblems, initialFilter]);

  const solvedInFilter = filteredProblems.filter((p) =>
    progress.solvedProblemIds.includes(p.id)
  ).length;

  const handleGenerateAiProblem = async () => {
    setAiLoading(true);
    setAiError(null);

    const targetSubjectName =
      initialFilter === 'all' ? '' : SUBJECT_API_NAMES[initialFilter];

    try {
      const response = await fetch('/api/ai-problem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: targetSubjectName,
          previousQuestions: aiProblems.slice(0, 5).map((p) => p.question),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setAiError(
          typeof data?.error === 'string'
            ? data.error
            : "AI dan yangi misol olishda xatolik yuz berdi."
        );
        return;
      }

      const generated = data as PracticeProblem;
      setAiProblems((prev) => [generated, ...prev]);
    } catch {
      setAiError(
        "Server bilan bog'lanishda muammo yuz berdi. Birozdan so'ng qayta urinib ko'ring."
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleCheckProblem = (problem: PracticeProblem) => {
    if (progress.solvedProblemIds.includes(problem.id)) return;

    let isCorrect = false;

    if (problem.type === 'mcq') {
      const chosen = selectedMcq[problem.id];
      if (chosen === undefined) return;
      isCorrect = chosen === problem.correctIndex;
    } else {
      const raw = (numericInputs[problem.id] ?? '').trim().replace(',', '.');
      if (!raw) return;
      const parsed = Number(raw);
      if (Number.isNaN(parsed) || problem.correctNumber === undefined) {
        setCheckedStatus((prev) => ({ ...prev, [problem.id]: 'wrong' }));
        return;
      }
      const tol = problem.numericTolerance ?? 0.05;
      isCorrect = Math.abs(parsed - problem.correctNumber) <= tol;
    }

    if (isCorrect) {
      setCheckedStatus((prev) => ({ ...prev, [problem.id]: 'correct' }));
      const newlyAwarded = onSolveProblem(problem.id, problem.isAiGenerated);
      if (newlyAwarded) {
        setJustAwarded((prev) => ({ ...prev, [problem.id]: true }));
      }
    } else {
      setCheckedStatus((prev) => ({ ...prev, [problem.id]: 'wrong' }));
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      {/* Header & AI Generator CTA */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
            <span className="text-indigo-400 font-semibold">Amaliy mashqlar</span>
            <span aria-hidden="true">·</span>
            <span>Har bir to'g'ri yechim uchun +25 XP</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] mt-2">
            Misollar yechish
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] mt-2 leading-relaxed">
            Quruq formulalar emas — hayotiy vaziyatlarga asoslangan masalalarni yeching. Xato
            qilsangiz, tizim qadam-baqadam yechimni tushuntirib beradi.
          </p>
        </div>

        <button
          type="button"
          disabled={aiLoading}
          onClick={handleGenerateAiProblem}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-sm font-semibold transition-all shadow-[0_0_24px_rgba(168,85,247,0.35)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          {aiLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              AI misol tuzmoqda...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              AI dan yangi misol olish
            </>
          )}
        </button>
      </div>

      {/* Filter Bar & Progress Summary */}
      <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div
          role="tablist"
          aria-label="Fan bo'yicha filtr"
          className="flex flex-wrap gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const active = initialFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFilterChange(tab.id)}
                className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? tab.activeClass
                    : 'border-slate-800 bg-slate-900/75 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-700'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#94A3B8] shrink-0">
          <Award className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
          <span className="font-mono tabular-nums text-[#F8FAFC] font-semibold">
            {solvedInFilter} / {filteredProblems.length}
          </span>
          <span>yechildi</span>
        </div>
      </div>

      {/* AI Error Banner */}
      {aiError && (
        <div className="mt-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/35 text-sm text-amber-100 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{aiError}</p>
        </div>
      )}

      {/* Problem Cards List */}
      <div className="mt-7 space-y-6">
        {filteredProblems.map((problem, index) => {
          const isSolved = progress.solvedProblemIds.includes(problem.id);
          const status = isSolved ? 'correct' : checkedStatus[problem.id];
          const accent = getSubjectAccent(problem.subjectId);
          const chosenMcq = isSolved ? problem.correctIndex : selectedMcq[problem.id];
          const numericVal = isSolved
            ? String(problem.correctNumber ?? '')
            : numericInputs[problem.id] ?? '';

          const canSubmit =
            problem.type === 'mcq'
              ? chosenMcq !== undefined
              : numericVal.trim().length > 0;

          return (
            <article
              key={problem.id}
              className={`bg-slate-900/75 backdrop-blur-md border rounded-2xl p-6 sm:p-7 transition-all duration-200 ${
                problem.isAiGenerated
                  ? 'border-purple-500/45 shadow-[0_0_28px_rgba(168,85,247,0.12)]'
                  : isSolved
                  ? 'border-emerald-500/35'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Card Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                  <span className="font-mono text-slate-500">
                    #{String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-slate-700" aria-hidden="true">·</span>
                  <span className={`${accent.text} font-semibold`}>
                    {problem.subjectName}
                  </span>
                  <span className="text-slate-700" aria-hidden="true">·</span>
                  <span className="text-[#94A3B8]">
                    {problem.type === 'numeric' ? 'Sonli javob' : 'Variantli test'}
                  </span>
                  {problem.isAiGenerated && (
                    <>
                      <span className="text-slate-700" aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-purple-300 font-semibold">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        AI yaratgan yangi misol
                      </span>
                    </>
                  )}
                </div>

                {isSolved && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    {justAwarded[problem.id] ? '+25 XP qo‘shildi!' : 'Yechilgan (+25 XP)'}
                  </span>
                )}
              </div>

              {/* Title & Scenario */}
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC] mt-3">
                {problem.title}
              </h2>

              <p className="mt-2.5 text-sm text-[#94A3B8] leading-relaxed bg-[#070B14]/75 border border-slate-800/90 rounded-xl p-4">
                {problem.scenario}
              </p>

              <p className="mt-4 text-[15px] sm:text-base font-semibold text-[#F8FAFC] leading-snug">
                {problem.question}
              </p>

              {/* Answer Input Area */}
              {problem.type === 'mcq' && problem.options ? (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {problem.options.map((opt, optIdx) => {
                    const isChosen = chosenMcq === optIdx;
                    const showCorrect = status === 'correct' && optIdx === problem.correctIndex;
                    const showWrong = status === 'wrong' && isChosen;

                    let optClass =
                      'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-800/60 text-[#F8FAFC]';
                    if (showCorrect) {
                      optClass =
                        'border-emerald-500/80 bg-emerald-500/15 text-emerald-100 font-medium';
                    } else if (showWrong) {
                      optClass = 'border-rose-500/80 bg-rose-500/15 text-rose-100';
                    } else if (isChosen) {
                      optClass = `${accent.selected} text-[#F8FAFC]`;
                    }

                    return (
                      <button
                        key={`${problem.id}-${optIdx}`}
                        type="button"
                        disabled={isSolved}
                        onClick={() => {
                          setSelectedMcq((prev) => ({ ...prev, [problem.id]: optIdx }));
                          setCheckedStatus((prev) => ({ ...prev, [problem.id]: undefined }));
                        }}
                        className={`text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center gap-3 min-h-[46px] ${optClass} ${
                          isSolved ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span className="font-mono text-xs font-semibold text-[#94A3B8] shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="leading-snug">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="text"
                      inputMode="decimal"
                      disabled={isSolved}
                      value={numericVal}
                      onChange={(e) => {
                        setNumericInputs((prev) => ({
                          ...prev,
                          [problem.id]: e.target.value,
                        }));
                        setCheckedStatus((prev) => ({ ...prev, [problem.id]: undefined }));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && canSubmit && !isSolved) {
                          handleCheckProblem(problem);
                        }
                      }}
                      placeholder={problem.numericPlaceholder || 'Javobni kiriting'}
                      aria-label={`${problem.title} uchun sonli javob`}
                      className="w-44 px-4 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 font-mono text-base text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none disabled:opacity-75"
                    />
                    {problem.numericUnit && (
                      <span className="font-mono text-sm text-[#94A3B8]">
                        {problem.numericUnit}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Check Button */}
              {!isSolved && (
                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    disabled={!canSubmit}
                    onClick={() => handleCheckProblem(problem)}
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                      canSubmit
                        ? accent.btn
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    Tekshirish
                  </button>
                  {!canSubmit && (
                    <span className="text-xs text-[#94A3B8]">
                      {problem.type === 'numeric'
                        ? 'Sonli javobni yozing'
                        : 'Variantlardan birini tanlang'}
                    </span>
                  )}
                </div>
              )}

              {/* Correct Feedback (Green animated confirmation) */}
              {status === 'correct' && (
                <div className="mt-5 p-4 rounded-xl bg-emerald-500/12 border border-emerald-500/40 text-sm text-emerald-100 flex items-start gap-3 animate-[fadeIn_200ms_ease-out]">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-emerald-300">
                      To'g'ri javob! {justAwarded[problem.id] ? '+25 XP qo‘shildi!' : ''}
                    </p>
                    <p className="mt-1 text-emerald-100/90 leading-relaxed">
                      {problem.shortExplanation}
                    </p>
                  </div>
                </div>
              )}

              {/* Wrong Feedback with Step-by-Step Solution */}
              {status === 'wrong' && (
                <div className="mt-5 p-4 sm:p-5 rounded-xl bg-rose-500/10 border border-rose-500/35 text-sm text-rose-100 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <XCircle
                      className="w-5 h-5 text-rose-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-rose-300">
                        Javob noto'g'ri chiqdi — keling, qadam-baqadam ko'rib chiqamiz:
                      </p>
                    </div>
                  </div>

                  <ol className="space-y-2 pl-7 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {problem.stepByStepSolution.map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
