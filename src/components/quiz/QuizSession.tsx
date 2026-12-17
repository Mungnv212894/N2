import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCheck,
  PenTool,
  RotateCcw,
  Sparkles,
  FileText,
  Filter,
  Eye,
} from 'lucide-react';
import type { BookMeta, QuizUnit } from '../../types/content';
import { useStudy } from '../../context/StudyContext';
import { FuriganaText } from '../common/FuriganaText';
import { QuestionCard } from './QuestionCard';
import { MimiVocabPanel } from '../vocab/MimiVocabPanel';

interface QuizSessionProps {
  book: BookMeta;
  unit: QuizUnit;
  onBack: () => void;
}

type PracticeMode = 'instant' | 'exam';

export const QuizSession: React.FC<QuizSessionProps> = ({ book, unit, onBack }) => {
  const { state, recordAnswer, clearUnitAnswers } = useStudy();
  const hasVocab = Boolean(unit.vocabEntries && unit.vocabEntries.length > 0);
  const [unitTab, setUnitTab] = useState<'vocab' | 'quiz'>(hasVocab ? 'vocab' : 'quiz');
  const [mode, setMode] = useState<PracticeMode>('instant');
  const [activeSectionId, setActiveSectionId] = useState<string>('all');
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [questionFilter, setQuestionFilter] = useState<'all' | 'wrong' | 'unanswered'>('all');

  const allQuestionIds = useMemo(
    () => unit.sections.flatMap((s) => s.questions.map((q) => q.id)),
    [unit]
  );

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const id of allQuestionIds) {
      const rec = state.answers[id];
      if (rec) {
        answered += 1;
        if (rec.isCorrect) correct += 1;
      }
    }
    return { total: allQuestionIds.length, answered, correct };
  }, [allQuestionIds, state.answers]);

  const visibleSections = useMemo(() => {
    return unit.sections
      .filter((s) => activeSectionId === 'all' || s.id === activeSectionId)
      .map((s) => ({
        ...s,
        questions:
          questionFilter === 'wrong'
            ? s.questions.filter((q) => {
                const rec = state.answers[q.id];
                return rec && !rec.isCorrect;
              })
            : questionFilter === 'unanswered'
              ? s.questions.filter((q) => !state.answers[q.id])
              : s.questions,
      }))
      .filter((s) => s.questions.length > 0);
  }, [unit.sections, activeSectionId, questionFilter, state.answers]);

  const handleReset = () => {
    clearUnitAnswers(allQuestionIds);
    setExamSubmitted(false);
    setShowAllAnswers(false);
    setQuestionFilter('all');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Breadcrumb + Header */}
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại {book.shortName}
      </button>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600">
              <span>{book.shortName}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <FileText className="h-3.5 w-3.5" />
                {unit.sourcePages}
              </span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              <FuriganaText text={unit.titleJp} />
            </h1>
            <p className="text-sm font-medium text-slate-600">{unit.titleVi}</p>
            <p className="text-xs text-slate-500">{unit.subtitle}</p>
          </div>

          {/* Score pill */}
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Tiến độ
              </div>
              <div className="text-lg font-bold text-slate-900">
                {stats.answered}/{stats.total}
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Đúng
              </div>
              <div className="text-lg font-bold text-emerald-600">
                {stats.correct}
                {stats.answered > 0 && (
                  <span className="ml-1 text-xs font-medium text-slate-500">
                    ({Math.round((stats.correct / stats.answered) * 100)}%)
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 2-Tab Switcher when Unit has full Vietnamese Vocabulary Book */}
        {hasVocab && (
          <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setUnitTab('vocab')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all sm:text-sm ${
                unitTab === 'vocab'
                  ? 'bg-white text-emerald-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Từ vựng bản dịch Full ({unit.vocabEntries!.length} từ)
            </button>
            <button
              type="button"
              onClick={() => setUnitTab('quiz')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all sm:text-sm ${
                unitTab === 'quiz'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PenTool className="h-4 w-4" />
              Bài tập thực hành ({stats.total} câu)
            </button>
          </div>
        )}

        {/* Mode & Action Bar (Quiz tab only) */}
        {unitTab === 'quiz' && (
          <>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setMode('instant')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                mode === 'instant'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Luyện tập (Xem giải ngay)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('exam');
                setExamSubmitted(false);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                mode === 'exam'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Thi thử (Nộp mới chấm)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setQuestionFilter((f) => (f === 'unanswered' ? 'all' : 'unanswered'))
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                questionFilter === 'unanswered'
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Filter className="h-3.5 w-3.5" />
              Chưa làm ({stats.total - stats.answered})
            </button>
            <button
              type="button"
              onClick={() =>
                setQuestionFilter((f) => (f === 'wrong' ? 'all' : 'wrong'))
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                questionFilter === 'wrong'
                  ? 'border-rose-300 bg-rose-50 text-rose-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Filter className="h-3.5 w-3.5" />
              Chỉ câu sai
            </button>
            <button
              type="button"
              onClick={() => setShowAllAnswers((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                showAllAnswers
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              {showAllAnswers ? 'Ẩn giải thích' : 'Xem tất cả giải thích'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại
            </button>
          </div>
        </div>

        {/* Section Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveSectionId('all')}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              activeSectionId === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Tất cả ({stats.total})
          </button>
          {unit.sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSectionId(sec.id)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                activeSectionId === sec.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Phần {sec.code} ({sec.questions.length})
            </button>
          ))}
        </div>
          </>
        )}
      </div>

      {/* VOCABULARY BOOK VIEW */}
      {unitTab === 'vocab' && hasVocab && (
        <MimiVocabPanel entries={unit.vocabEntries!} />
      )}

      {/* Sections & Questions */}
      {unitTab === 'quiz' && (
        <>
          {visibleSections.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Sparkles className="mx-auto mb-2 h-8 w-8 text-emerald-500" />
          <p className="font-semibold text-slate-800">
            {questionFilter === 'unanswered'
              ? 'Bạn đã hoàn thành toàn bộ câu hỏi trong phần này!'
              : 'Không có câu làm sai nào trong phần này!'}
          </p>
          <button
            type="button"
            onClick={() => setQuestionFilter('all')}
            className="mt-3 text-sm font-semibold text-indigo-600 hover:underline"
          >
            Hiển thị lại tất cả câu hỏi
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {visibleSections.map((section) => (
            <section key={section.id} className="space-y-4">
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-indigo-600 px-2 py-0.5 text-xs font-bold text-white">
                    Phần {section.code}
                  </span>
                  {section.focusTag && (
                    <span className="text-xs font-semibold text-indigo-800">
                      {section.focusTag}
                    </span>
                  )}
                </div>
                <p className="jp-question-line mt-1.5 whitespace-pre-line text-sm font-medium text-slate-900">
                  <FuriganaText text={section.instructionJp} />
                </p>
                <p className="mt-0.5 whitespace-pre-line text-xs text-slate-600">{section.instructionVi}</p>
              </div>

              <div className="space-y-4">
                {section.questions.map((q) => {
                  const rec = state.answers[q.id];
                  const isRevealed =
                    showAllAnswers ||
                    (mode === 'instant' ? Boolean(rec) : examSubmitted);
                  return (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      sectionCode={section.code}
                      selectedKey={rec?.selectedKey}
                      isRevealed={isRevealed}
                      onSelect={(key) => recordAnswer(q.id, key, key === q.correctKey)}
                    />
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

          {mode === 'exam' && !examSubmitted && (
            <div className="sticky bottom-4 mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setExamSubmitted(true)}
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-700"
              >
                <CheckCheck className="h-4 w-4" />
                Nộp bài &amp; Xem giải thích ({stats.answered}/{stats.total} câu đã chọn)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
