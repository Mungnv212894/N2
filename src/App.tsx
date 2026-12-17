import React, { useMemo, useState } from 'react';
import { BOOKS } from './data/books';
import type { BookMeta, StudyUnit } from './types/content';
import { StudyProvider, useStudy } from './context/StudyContext';
import { TopBar } from './components/layout/TopBar';
import { DashboardPage } from './pages/DashboardPage';
import { BookDetailPage } from './pages/BookDetailPage';
import { WrongBankPage } from './pages/WrongBankPage';
import { SrsReviewPage } from './pages/SrsReviewPage';
import { QuizSession } from './components/quiz/QuizSession';
import { DokkaiStudyView } from './components/reading/DokkaiStudyView';
import { KanjiStudyView } from './components/kanji/KanjiStudyView';
import { ChoukaiStudyView } from './components/listening/ChoukaiStudyView';
import { isSrsDue } from './utils/srs';

type RouteState =
  | { view: 'dashboard' }
  | { view: 'book'; bookId: BookMeta['id'] }
  | { view: 'unit'; bookId: BookMeta['id']; unitId: string }
  | { view: 'wrong-bank' }
  | { view: 'srs' };

const AppShell: React.FC = () => {
  const { state } = useStudy();
  const [route, setRoute] = useState<RouteState>({ view: 'dashboard' });

  const wrongCount = useMemo(
    () => Object.values(state.answers).filter((a) => !a.isCorrect).length,
    [state.answers]
  );

  const srsDueCount = useMemo(
    () => Object.values(state.srs).filter((c) => isSrsDue(c)).length,
    [state.srs]
  );

  const activeBook =
    route.view === 'book' || route.view === 'unit'
      ? BOOKS.find((b) => b.id === route.bookId)
      : undefined;

  const activeUnit: StudyUnit | undefined =
    route.view === 'unit' && activeBook
      ? activeBook.units.find((u) => u.id === route.unitId)
      : undefined;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <TopBar
        activeView={route.view}
        wrongCount={wrongCount}
        srsDueCount={srsDueCount}
        onGoHome={() => setRoute({ view: 'dashboard' })}
        onGoWrongBank={() => setRoute({ view: 'wrong-bank' })}
        onGoSrs={() => setRoute({ view: 'srs' })}
      />

      <main className="pb-16">
        {route.view === 'dashboard' && (
          <DashboardPage
            onOpenBook={(book) => setRoute({ view: 'book', bookId: book.id })}
            onQuickStartUnit={(book, unitId) =>
              setRoute({ view: 'unit', bookId: book.id, unitId })
            }
            onOpenSrs={() => setRoute({ view: 'srs' })}
          />
        )}

        {route.view === 'book' && activeBook && (
          <BookDetailPage
            book={activeBook}
            onBack={() => setRoute({ view: 'dashboard' })}
            onSelectUnit={(unit) =>
              setRoute({ view: 'unit', bookId: activeBook.id, unitId: unit.id })
            }
          />
        )}

        {route.view === 'unit' && activeBook && activeUnit && (
          <>
            {activeUnit.kind === 'quiz' ? (
              <QuizSession
                book={activeBook}
                unit={activeUnit}
                onBack={() => setRoute({ view: 'book', bookId: activeBook.id })}
              />
            ) : activeUnit.kind === 'reading' ? (
              <DokkaiStudyView
                book={activeBook}
                unit={activeUnit}
                onBack={() => setRoute({ view: 'book', bookId: activeBook.id })}
              />
            ) : activeUnit.kind === 'kanji' ? (
              <KanjiStudyView
                book={activeBook}
                unit={activeUnit}
                onBack={() => setRoute({ view: 'book', bookId: activeBook.id })}
              />
            ) : (
              <ChoukaiStudyView
                book={activeBook}
                unit={activeUnit}
                onBack={() => setRoute({ view: 'book', bookId: activeBook.id })}
              />
            )}
          </>
        )}

        {route.view === 'wrong-bank' && (
          <WrongBankPage
            onBack={() => setRoute({ view: 'dashboard' })}
            onOpenUnit={(bookId, unitId) => setRoute({ view: 'unit', bookId, unitId })}
          />
        )}

        {route.view === 'srs' && (
          <SrsReviewPage onBack={() => setRoute({ view: 'dashboard' })} />
        )}
      </main>
    </div>
  );
};

export function App() {
  return (
    <StudyProvider>
      <AppShell />
    </StudyProvider>
  );
}

export default App;
