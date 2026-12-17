import React, { useMemo } from 'react';
import { Bookmark, CheckCircle2, XCircle, Lightbulb, Languages } from 'lucide-react';
import type { QuizQuestion } from '../../types/content';
import { useStudy } from '../../context/StudyContext';
import { FuriganaText } from '../common/FuriganaText';
import { getShuffledOptions } from '../../utils/shuffle';

interface QuestionCardProps {
  question: QuizQuestion;
  sectionCode: string;
  selectedKey?: string;
  isRevealed: boolean;
  onSelect: (key: string) => void;
  /** When > 0, shuffles option display order deterministically per seed */
  optionShuffleSeed?: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  sectionCode,
  selectedKey,
  isRevealed,
  onSelect,
  optionShuffleSeed = 0,
}) => {
  const { settings, toggleBookmark, isBookmarked } = useStudy();
  const bookmarked = isBookmarked(question.id);
  const isCorrect = selectedKey === question.correctKey;

  const { options: displayedOptions, displayLabels } = useMemo(
    () => getShuffledOptions(question, optionShuffleSeed),
    [question, optionShuffleSeed]
  );

  const labelFor = (key: string) => displayLabels[key] ?? key;

  const textSizeClass =
    settings.fontSize === 'large' ? 'text-lg sm:text-xl' : 'text-base sm:text-[17px]';
  const optionSizeClass =
    settings.fontSize === 'large' ? 'text-base sm:text-lg' : 'text-sm sm:text-base';

  return (
    <article
      className={`rounded-2xl border bg-white p-5 shadow-xs transition-all sm:p-6 ${
        isRevealed
          ? isCorrect
            ? 'border-emerald-200/90'
            : selectedKey
              ? 'border-rose-200/90'
              : 'border-slate-200'
          : 'border-slate-200/90 hover:border-slate-300'
      }`}
    >
      {/* Header row */}
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
            Phần {sectionCode} · Câu {question.number}
          </span>
          {question.targetWord && (
            <span className="inline-flex items-center rounded-lg bg-indigo-50 px-2.5 py-1 text-sm font-bold text-indigo-700">
              <FuriganaText text={question.targetWord} />
            </span>
          )}
          {isRevealed && selectedKey && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                isCorrect
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" /> Chính xác
                </>
              ) : (
                <>
                  <XCircle className="h-3.5 w-3.5" /> Chưa đúng (Đáp án: {labelFor(question.correctKey).toUpperCase()})
                </>
              )}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleBookmark(question.id)}
          title={bookmarked ? 'Bỏ đánh dấu' : 'Đánh dấu câu này để xem lại'}
          className={`rounded-lg p-1.5 transition-colors ${
            bookmarked
              ? 'bg-amber-50 text-amber-500'
              : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-amber-400' : ''}`} />
        </button>
      </div>

      {/* Prompt */}
      <div className={`jp-question-line mb-4 font-medium text-slate-900 ${textSizeClass}`}>
        <FuriganaText text={question.prompt} />
      </div>

      {/* Options */}
      <div
        className={`grid gap-2.5 ${
          question.options.every((o) => o.text.length < 28)
            ? 'grid-cols-1 sm:grid-cols-2'
            : 'grid-cols-1'
        }`}
      >
        {displayedOptions.map((opt) => {
          const isThisSelected = selectedKey === opt.key;
          const isThisCorrect = opt.key === question.correctKey;

          let style =
            'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40';
          let badgeStyle = 'bg-slate-100 text-slate-600';

          if (isRevealed) {
            if (isThisCorrect) {
              style = 'border-emerald-400 bg-emerald-50/70 text-emerald-950';
              badgeStyle = 'bg-emerald-600 text-white';
            } else if (isThisSelected && !isThisCorrect) {
              style = 'border-rose-300 bg-rose-50/70 text-rose-950';
              badgeStyle = 'bg-rose-600 text-white';
            } else {
              style = 'border-slate-100 bg-slate-50/50 text-slate-500';
              badgeStyle = 'bg-slate-200 text-slate-500';
            }
          } else if (isThisSelected) {
            style = 'border-indigo-500 bg-indigo-50/80 text-indigo-950 ring-1 ring-indigo-500';
            badgeStyle = 'bg-indigo-600 text-white';
          }

          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => onSelect(opt.key)}
              className={`group flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${style}`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold uppercase transition-colors ${badgeStyle}`}
              >
                {labelFor(opt.key)}
              </span>
              <div className="min-w-0 flex-1">
                <div className={`jp-question-line leading-snug ${optionSizeClass}`}>
                  <FuriganaText text={opt.text} />
                </div>
                {isRevealed && opt.meaningVi && (
                  <p className="mt-0.5 text-xs text-slate-500">{opt.meaningVi}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Explanation Drawer */}
      {isRevealed && (
        <div className="mt-5 space-y-3 rounded-xl border border-indigo-100 bg-slate-50/90 p-4">
          {/* Translation */}
          <div className="flex items-start gap-2 text-sm text-slate-700">
            <Languages className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
            <div>
              <span className="font-semibold text-slate-900">Dịch nghĩa: </span>
              {question.translationVi}
            </div>
          </div>

          {/* Core explanation */}
          <div className="flex items-start gap-2 text-sm text-slate-700">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <div className="space-y-1.5">
              {question.grammarPoint && (
                <div className="inline-block rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800 border border-amber-200/70">
                  Điểm trọng tâm: {question.grammarPoint}
                </div>
              )}
              <p className="leading-relaxed text-slate-700">{question.explanationVi}</p>
            </div>
          </div>

          {/* Option-by-option breakdown */}
          <div className="border-t border-slate-200/80 pt-3">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Phân tích từng phương án
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {displayedOptions.map((opt) => {
                const isThisCorrect = opt.key === question.correctKey;
                return (
                  <li key={opt.key} className="flex items-start gap-2">
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-bold uppercase ${
                        isThisCorrect
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {labelFor(opt.key)}
                    </span>
                    <span className={isThisCorrect ? 'font-medium text-emerald-900' : 'text-slate-600'}>
                      {opt.noteVi}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
};
