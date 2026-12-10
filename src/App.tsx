import { useCallback, useEffect, useState } from 'react';
import { MainSection, SubjectId } from './types/app';
import { useProgress } from './hooks/useProgress';
import { Navbar } from './components/Navbar';
import { LearnSection } from './components/LearnSection';
import { PracticeSection } from './components/PracticeSection';
import { AiQuestionsSection } from './components/AiQuestionsSection';
import { AuthorCard } from './components/AuthorCard';

export default function App() {
  const [activeSection, setActiveSection] = useState<MainSection>('learn');
  const [selectedLessonSubject, setSelectedLessonSubject] = useState<SubjectId | null>(null);
  const [practiceFilter, setPracticeFilter] = useState<SubjectId | 'all'>('all');

  const { progress, recordSolvedProblem, resetProgress } = useProgress();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection, selectedLessonSubject]);

  const handleSelectSection = useCallback((section: MainSection) => {
    setActiveSection(section);
    if (section === 'learn') {
      setSelectedLessonSubject(null);
    }
  }, []);

  const handleSelectLessonSubject = useCallback((subjectId: SubjectId | null) => {
    setActiveSection('learn');
    setSelectedLessonSubject(subjectId);
  }, []);

  const handleGoToPracticeFromLesson = useCallback((subjectId: SubjectId) => {
    setPracticeFilter(subjectId);
    setActiveSection('practice');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#070B14] text-[#F8FAFC]">
      <Navbar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        progress={progress}
        onResetProgress={resetProgress}
      />

      <main className="flex-1">
        {activeSection === 'learn' && (
          <LearnSection
            selectedSubject={selectedLessonSubject}
            onSelectSubject={handleSelectLessonSubject}
            onGoToPractice={handleGoToPracticeFromLesson}
            progress={progress}
          />
        )}

        {activeSection === 'practice' && (
          <PracticeSection
            initialFilter={practiceFilter}
            onFilterChange={setPracticeFilter}
            progress={progress}
            onSolveProblem={recordSolvedProblem}
          />
        )}

        {activeSection === 'ai-chat' && <AiQuestionsSection />}
      </main>

      {/* Footer with Modern Developer Profile Card */}
      <footer className="mt-16 border-t border-slate-800/80 bg-[#050811]/95">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
          <AuthorCard />

          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <p className="font-medium text-[#F8FAFC]">
              Hayotiy Fan — 5 ta fan bo'yicha real hayotiy interaktiv platforma
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => handleSelectSection('learn')}
                className="hover:text-indigo-400 transition-colors"
              >
                O'rganish
              </button>
              <button
                type="button"
                onClick={() => handleSelectSection('practice')}
                className="hover:text-cyan-400 transition-colors"
              >
                Misollar yechish
              </button>
              <button
                type="button"
                onClick={() => handleSelectSection('ai-chat')}
                className="hover:text-purple-400 transition-colors"
              >
                AI ga savollar
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
