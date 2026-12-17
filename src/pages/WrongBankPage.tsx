import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Filter,
  FolderOpen,
  Languages,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { BOOKS, getAllIndexedQuestions, type IndexedQuestion } from '../data/books';
import type { BookId } from '../types/content';
import { useStudy } from '../context/StudyContext';
import { FuriganaText } from '../components/common/FuriganaText';

interface WrongBankPageProps {
  onBack: () => void;
  onOpenUnit?: (bookId: BookId, unitId: string) => void;
}

const BOOK_BADGE_COLORS: Record<BookId, string> = {
  'mimi-goi': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'shinkanzen-bunpou': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'shinkanzen-dokkai': 'bg-amber-50 text-amber-800 border-amber-200',
  'kanji-master': 'bg-rose-50 text-rose-700 border-rose-200',
  'shinkanzen-choukai': 'bg-sky-50 text-sky-700 border-sky-200',
};

export const WrongBankPage: React.FC<WrongBankPageProps> = ({ onBack, onOpenUnit }) => {
  const { state, recordAnswer } = useStudy();
  const allQuestions = useMemo(() => getAllIndexedQuestions(), []);

  const [selectedBookId, setSelectedBookId] = useState<BookId | 'all'>('all');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('all');

  const wrongQuestions = useMemo(
    () =>
      allQuestions.filter((q) => {
        const rec = state.answers[q.id];
        return rec && !rec.isCorrect;
      }),
    [allQuestions, state.answers]
  );

  // Count wrong questions per book
  const wrongCountByBook = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const q of wrongQuestions) {
      counts[q.bookId] = (counts[q.bookId] ?? 0) + 1;
    }
    return counts;
  }, [wrongQuestions]);

  // Units that currently have wrong questions (filtered by selectedBookId)
  const availableUnits = useMemo(() => {
    const map = new Map<
      string,
      { unitId: string; unitTitleVi: string; bookId: BookId; bookShortName: string; count: number }
    >();
    for (const q of wrongQuestions) {
      if (selectedBookId !== 'all' && q.bookId !== selectedBookId) continue;
      const existing = map.get(q.unitId);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(q.unitId, {
          unitId: q.unitId,
          unitTitleVi: q.unitTitleVi,
          bookId: q.bookId,
          bookShortName: q.bookShortName,
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [wrongQuestions, selectedBookId]);

  const effectiveUnitId =
    selectedUnitId === 'all' || availableUnits.some((u) => u.unitId === selectedUnitId)
      ? selectedUnitId
      : 'all';

  const filteredQuestions = useMemo(() => {
    return wrongQuestions.filter((q) => {
      if (selectedBookId !== 'all' && q.bookId !== selectedBookId) return false;
      if (effectiveUnitId !== 'all' && q.unitId !== effectiveUnitId) return false;
      return true;
    });
  }, [wrongQuestions, selectedBookId, effectiveUnitId]);

  // Group filtered questions by Book -> Unit so they are never lumped together
  const groupedByBookAndUnit = useMemo(() => {
    const bookMap = new Map<
      BookId,
      {
        bookId: BookId;
        bookShortName: string;
        units: Map<string, { unitId: string; unitTitleVi: string; questions: IndexedQuestion[] }>;
      }
    >();

    for (const q of filteredQuestions) {
      let bookGroup = bookMap.get(q.bookId);
      if (!bookGroup) {
        bookGroup = {
          bookId: q.bookId,
          bookShortName: q.bookShortName,
          units: new Map(),
        };
        bookMap.set(q.bookId, bookGroup);
      }
      let unitGroup = bookGroup.units.get(q.unitId);
      if (!unitGroup) {
        unitGroup = {
          unitId: q.unitId,
          unitTitleVi: q.unitTitleVi,
          questions: [],
        };
        bookGroup.units.set(q.unitId, unitGroup);
      }
      unitGroup.questions.push(q);
    }

    return Array.from(bookMap.values()).map((b) => ({
      ...b,
      units: Array.from(b.units.values()),
    }));
  }, [filteredQuestions]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại tủ sách
      </button>

      {/* Header & Filters */}
      <div className="mb-6 rounded-2xl border border-rose-200/80 bg-white p-5 shadow-xs sm:p-6">
        <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Sổ tay ôn lại các câu làm sai ({wrongQuestions.length})
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Phân loại rõ ràng theo từng <strong>cuốn sách</strong> và từng <strong>bài học / chương</strong>. Chọn lại đáp án đúng để đánh dấu đã nắm vững!
        </p>

        {wrongQuestions.length > 0 && (
          <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
            {/* Step 1: Book filter pills */}
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                <BookOpen className="h-3.5 w-3.5" />
                Lọc theo cuốn sách
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBookId('all');
                    setSelectedUnitId('all');
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                    selectedBookId === 'all'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Tất cả ({wrongQuestions.length})
                </button>
                {BOOKS.map((book) => {
                  const cnt = wrongCountByBook[book.id] ?? 0;
                  const isActive = selectedBookId === book.id;
                  return (
                    <button
                      key={book.id}
                      type="button"
                      disabled={cnt === 0}
                      onClick={() => {
                        setSelectedBookId(book.id);
                        setSelectedUnitId('all');
                      }}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                        isActive
                          ? 'bg-rose-600 text-white'
                          : cnt === 0
                            ? 'cursor-not-allowed bg-slate-50 text-slate-300'
                            : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-700'
                      }`}
                    >
                      {book.shortName} ({cnt})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Unit/Lesson dropdown filter */}
            {availableUnits.length > 1 && (
              <div>
                <label
                  htmlFor="wrong-unit-select"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  <Filter className="h-3.5 w-3.5" />
                  Lọc theo bài / chương ({availableUnits.length} bài có câu sai)
                </label>
                <select
                  id="wrong-unit-select"
                  value={effectiveUnitId}
                  onChange={(e) => setSelectedUnitId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:border-rose-400 focus:bg-white focus:outline-none sm:text-sm"
                >
                  <option value="all">
                    Tất cả các bài ({filteredQuestions.length} câu đang hiển thị)
                  </option>
                  {availableUnits.map((u) => (
                    <option key={u.unitId} value={u.unitId}>
                      {selectedBookId === 'all' ? `[${u.bookShortName}] ` : ''}
                      {u.unitTitleVi} ({u.count} câu)
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Empty state */}
      {wrongQuestions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Sparkles className="mx-auto mb-2.5 h-9 w-9 text-emerald-500" />
          <h2 className="text-base font-bold text-slate-900">Tuyệt vời! Chưa có câu làm sai nào.</h2>
          <p className="mt-1 text-sm text-slate-500">
            Hãy bắt đầu luyện bài tập ở cả 4 cuốn sách; bất kỳ câu nào làm sai sẽ được phân loại theo từng cuốn &amp; từng bài tại đây.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByBookAndUnit.map((bookGroup) => (
            <section key={bookGroup.bookId} className="space-y-5">
              {/* Book Header */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-bold ${
                      BOOK_BADGE_COLORS[bookGroup.bookId]
                    }`}
                  >
                    {bookGroup.bookShortName}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {bookGroup.units.reduce((sum, u) => sum + u.questions.length, 0)} câu sai ·{' '}
                    {bookGroup.units.length} bài
                  </span>
                </div>
              </div>

              {/* Units inside this Book */}
              {bookGroup.units.map((unitGroup) => (
                <div key={unitGroup.unitId} className="space-y-3">
                  {/* Unit Sub-header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-100/90 px-4 py-2.5">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <FolderOpen className="h-4 w-4 shrink-0 text-rose-500" />
                      <span>{unitGroup.unitTitleVi}</span>
                      <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-700">
                        {unitGroup.questions.length} câu
                      </span>
                    </div>
                    {onOpenUnit && (
                      <button
                        type="button"
                        onClick={() => onOpenUnit(bookGroup.bookId, unitGroup.unitId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
                      >
                        Mở bài gốc
                        <ExternalLink className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Questions in this Unit */}
                  <div className="space-y-3">
                    {unitGroup.questions.map((q) => {
                      const rec = state.answers[q.id];
                      return (
                        <article
                          key={q.id}
                          className="rounded-2xl border border-rose-200/90 bg-white p-5 shadow-xs"
                        >
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded-md bg-slate-100 px-2.5 py-1 font-bold text-slate-700">
                                {q.sectionLabel} · Câu {q.questionNumber}
                              </span>
                              <span className="text-slate-400">{q.sourcePages}</span>
                            </div>
                            <span className="font-semibold text-rose-600">
                              Bạn đã chọn: {rec?.selectedKey.toUpperCase()} · Đáp án đúng:{' '}
                              {q.correctKey.toUpperCase()}
                            </span>
                          </div>

                          <div className="jp-question-line text-base font-medium text-slate-900">
                            <FuriganaText text={q.promptJp} />
                          </div>

                          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {q.options.map((opt) => {
                              const isRight = opt.key === q.correctKey;
                              const isPickedWrong = rec?.selectedKey === opt.key && !isRight;
                              return (
                                <button
                                  key={opt.key}
                                  type="button"
                                  onClick={() => recordAnswer(q.id, opt.key, isRight)}
                                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition-colors ${
                                    isRight
                                      ? 'border-emerald-400 bg-emerald-50/70 text-emerald-950 hover:bg-emerald-100/70'
                                      : isPickedWrong
                                        ? 'border-rose-300 bg-rose-50/70 text-rose-950'
                                        : 'border-slate-200 bg-slate-50/50 text-slate-600'
                                  }`}
                                >
                                  <span
                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs font-bold uppercase ${
                                      isRight
                                        ? 'bg-emerald-600 text-white'
                                        : isPickedWrong
                                          ? 'bg-rose-600 text-white'
                                          : 'bg-white text-slate-600 shadow-2xs'
                                    }`}
                                  >
                                    {opt.key}
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <div className="jp-question-line">
                                      <FuriganaText text={opt.text} />
                                    </div>
                                    {opt.meaningVi && (
                                      <p className="mt-0.5 text-xs text-slate-500">{opt.meaningVi}</p>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>

                          {/* Full Explanation Drawer matching QuestionCard */}
                          <div className="mt-4 space-y-3 rounded-xl border border-indigo-100 bg-slate-50/90 p-4">
                            {q.translationVi && (
                              <div className="flex items-start gap-2 text-sm text-slate-700">
                                <Languages className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                                <div>
                                  <span className="font-semibold text-slate-900">Dịch nghĩa: </span>
                                  {q.translationVi}
                                </div>
                              </div>
                            )}

                            <div className="flex items-start gap-2 text-sm text-slate-700">
                              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                              <div className="space-y-1.5">
                                {q.grammarPoint && (
                                  <div className="inline-block rounded-md border border-amber-200/70 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">
                                    Điểm trọng tâm: {q.grammarPoint}
                                  </div>
                                )}
                                <p className="leading-relaxed text-slate-700">{q.explanationVi}</p>
                              </div>
                            </div>

                            {/* Full option-by-option breakdown */}
                            <div className="border-t border-slate-200/80 pt-3">
                              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                                Phân tích từng phương án
                              </p>
                              <ul className="space-y-1.5 text-xs sm:text-sm">
                                {q.options.map((opt) => {
                                  const isRight = opt.key === q.correctKey;
                                  return (
                                    <li key={opt.key} className="flex items-start gap-2">
                                      <span
                                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-bold uppercase ${
                                          isRight
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : 'bg-slate-200 text-slate-600'
                                        }`}
                                      >
                                        {opt.key}
                                      </span>
                                      <span
                                        className={
                                          isRight
                                            ? 'font-medium text-emerald-900'
                                            : 'text-slate-600'
                                        }
                                      >
                                        {opt.noteVi}
                                      </span>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          </div>

                          <div className="mt-3 flex justify-end">
                            <button
                              type="button"
                              onClick={() => recordAnswer(q.id, q.correctKey, true)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Đã hiểu &amp; Gỡ khỏi sổ câu sai
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
