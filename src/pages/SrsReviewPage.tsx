import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Brain,
  CalendarClock,
  CheckCircle2,
  Languages,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import { BOOKS, getAllIndexedQuestions, type IndexedQuestion } from '../data/books';
import type { BookId } from '../types/content';
import { useStudy } from '../context/StudyContext';
import {
  formatNextReviewVi,
  getBoxLabelVi,
  getIntervalDaysForBox,
  isSrsDue,
} from '../utils/srs';
import { FuriganaText } from '../components/common/FuriganaText';

interface SrsReviewPageProps {
  onBack: () => void;
}

export const SrsReviewPage: React.FC<SrsReviewPageProps> = ({ onBack }) => {
  const { state, settings, submitSrsReview, removeSrsItem } = useStudy();
  const [tab, setTab] = useState<'review' | 'schedule'>('review');
  const [selectedBookId, setSelectedBookId] = useState<BookId | 'all'>('all');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('all');
  const [practiceEarly, setPracticeEarly] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [reviewedInSession, setReviewedInSession] = useState(0);
  const [correctInSession, setCorrectInSession] = useState(0);
  const [earlyIndex, setEarlyIndex] = useState(0);

  const allQuestionsMap = useMemo(() => {
    const map = new Map<string, IndexedQuestion>();
    for (const q of getAllIndexedQuestions()) {
      map.set(q.id, q);
    }
    return map;
  }, []);

  const now = Date.now();

  const trackedEntries = useMemo(() => {
    return Object.entries(state.srs)
      .map(([id, card]) => {
        const question = allQuestionsMap.get(id);
        return question ? { id, card, question } : null;
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .sort((a, b) => a.card.nextReviewAt - b.card.nextReviewAt);
  }, [state.srs, allQuestionsMap]);

  const availableUnits = useMemo(() => {
    const map = new Map<string, { unitId: string; unitTitleVi: string; bookShortName: string; count: number }>();
    for (const e of trackedEntries) {
      if (selectedBookId !== 'all' && e.question.bookId !== selectedBookId) continue;
      const existing = map.get(e.question.unitId);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(e.question.unitId, {
          unitId: e.question.unitId,
          unitTitleVi: e.question.unitTitleVi,
          bookShortName: e.question.bookShortName,
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [trackedEntries, selectedBookId]);

  const effectiveUnitId =
    selectedUnitId === 'all' || availableUnits.some((u) => u.unitId === selectedUnitId)
      ? selectedUnitId
      : 'all';

  const filteredTracked = useMemo(() => {
    return trackedEntries.filter((e) => {
      if (selectedBookId !== 'all' && e.question.bookId !== selectedBookId) return false;
      if (effectiveUnitId !== 'all' && e.question.unitId !== effectiveUnitId) return false;
      return true;
    });
  }, [trackedEntries, selectedBookId, effectiveUnitId]);

  const dueEntries = useMemo(
    () => filteredTracked.filter((e) => isSrsDue(e.card, now)),
    [filteredTracked, now]
  );

  const masteredCount = useMemo(
    () => filteredTracked.filter((e) => e.card.box >= 2).length,
    [filteredTracked]
  );

  const activeQueue = practiceEarly ? filteredTracked : dueEntries;
  const currentEntry = practiceEarly
    ? activeQueue[earlyIndex % Math.max(1, activeQueue.length)]
    : activeQueue[0];

  const textSizeClass =
    settings.fontSize === 'large' ? 'text-lg sm:text-xl' : 'text-base sm:text-[17px]';

  const handleChooseOption = (key: string) => {
    if (selectedKey !== null || !currentEntry) return;
    setSelectedKey(key);
    if (key === currentEntry.question.correctKey) {
      setCorrectInSession((c) => c + 1);
    }
  };

  const handleCommitOutcome = (outcome: 'again' | 'good') => {
    if (!currentEntry) return;
    submitSrsReview(currentEntry.id, outcome);
    setReviewedInSession((n) => n + 1);
    setSelectedKey(null);
    if (practiceEarly) {
      setEarlyIndex((i) => i + 1);
    }
  };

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

      {/* Header */}
      <div className="mb-6 rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/80 via-white to-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
              <Brain className="h-3.5 w-3.5" />
              Lặp lại ngắt quãng (SRS: 1 → 3 → 7 → 14 → 30 ngày)
            </div>
            <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
              Ôn tập thông minh hôm nay
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Mọi câu làm sai từ cả 4 cuốn sách sẽ tự động vào đây để nhắc lại đúng thời điểm não sắp quên.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 rounded-xl border border-indigo-100 bg-white px-4 py-2.5 text-center shadow-2xs">
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Cần ôn</div>
              <div className="text-lg font-bold text-rose-600">{dueEntries.length}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Đang theo</div>
              <div className="text-lg font-bold text-slate-900">{trackedEntries.length}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Nhớ bền</div>
              <div className="text-lg font-bold text-emerald-600">{masteredCount}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setTab('review')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all sm:text-sm ${
              tab === 'review'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Brain className="h-4 w-4" />
            Phiên ôn tập ({dueEntries.length} đến hạn)
          </button>
          <button
            type="button"
            onClick={() => setTab('schedule')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all sm:text-sm ${
              tab === 'schedule'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CalendarClock className="h-4 w-4" />
            Lịch ôn tất cả ({filteredTracked.length})
          </button>
        </div>

        {/* Book & Unit Filter inside SRS */}
        {trackedEntries.length > 0 && (
          <div className="mt-4 space-y-2.5 border-t border-indigo-100 pt-4">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedBookId('all');
                  setSelectedUnitId('all');
                  setSelectedKey(null);
                }}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  selectedBookId === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                Tất cả sách ({trackedEntries.length})
              </button>
              {BOOKS.map((book) => {
                const cnt = trackedEntries.filter((e) => e.question.bookId === book.id).length;
                return (
                  <button
                    key={book.id}
                    type="button"
                    disabled={cnt === 0}
                    onClick={() => {
                      setSelectedBookId(book.id);
                      setSelectedUnitId('all');
                      setSelectedKey(null);
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                      selectedBookId === book.id
                        ? 'bg-indigo-600 text-white'
                        : cnt === 0
                          ? 'cursor-not-allowed bg-slate-50 text-slate-300'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-indigo-50 hover:text-indigo-700'
                    }`}
                  >
                    {book.shortName} ({cnt})
                  </button>
                );
              })}
            </div>

            {availableUnits.length > 1 && (
              <select
                value={effectiveUnitId}
                onChange={(e) => {
                  setSelectedUnitId(e.target.value);
                  setSelectedKey(null);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-indigo-400 focus:outline-none sm:text-sm"
              >
                <option value="all">Tất cả bài học ({filteredTracked.length} thẻ)</option>
                {availableUnits.map((u) => (
                  <option key={u.unitId} value={u.unitId}>
                    {selectedBookId === 'all' ? `[${u.bookShortName}] ` : ''}
                    {u.unitTitleVi} ({u.count} thẻ)
                  </option>
                ))}
              </select>
            )}
          </div>
        )}
      </div>

      {/* TAB 1: FOCUSED ONE-BY-ONE REVIEW */}
      {tab === 'review' && (
        <>
          {!currentEntry ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <Sparkles className="mx-auto mb-3 h-10 w-10 text-emerald-500" />
              <h2 className="text-lg font-bold text-slate-900">
                {trackedEntries.length === 0
                  ? 'Chưa có câu nào trong hàng đợi SRS!'
                  : 'Tuyệt vời! Bạn đã ôn sạch toàn bộ câu đến hạn hôm nay!'}
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
                {trackedEntries.length === 0
                  ? 'Khi bạn làm bài tập ở 4 cuốn sách, bất kỳ câu nào chọn sai sẽ tự động được thêm vào lịch ôn thông minh 1 → 3 → 7 ngày tại đây.'
                  : `Phiên này bạn đã ôn ${reviewedInSession} câu (đúng ${correctInSession} câu). Hẹn gặp lại bạn vào lịch ôn tiếp theo!`}
              </p>

              {trackedEntries.length > 0 && !practiceEarly && (
                <button
                  type="button"
                  onClick={() => {
                    setPracticeEarly(true);
                    setEarlyIndex(0);
                    setSelectedKey(null);
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  Ôn tập sớm ({trackedEntries.length} thẻ đang theo dõi)
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {/* Session status */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                <span>
                  {practiceEarly
                    ? `Chế độ ôn sớm · Thẻ ${(earlyIndex % activeQueue.length) + 1}/${activeQueue.length}`
                    : `Còn ${dueEntries.length} câu cần ôn hôm nay`}
                </span>
                <span>
                  Đã ôn phiên này: <strong className="text-indigo-700">{reviewedInSession}</strong>
                </span>
              </div>

              {/* Card */}
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                        {currentEntry.question.bookShortName}
                      </span>
                      <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800">
                        {currentEntry.question.sectionLabel} · Câu {currentEntry.question.questionNumber}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-600">
                      {currentEntry.question.unitTitleVi}
                      <span className="ml-1.5 font-normal text-slate-400">
                        ({currentEntry.question.sourcePages})
                      </span>
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                    {getBoxLabelVi(currentEntry.card.box)}
                  </span>
                </div>

                <div className={`jp-question-line mb-5 font-medium text-slate-900 ${textSizeClass}`}>
                  <FuriganaText text={currentEntry.question.promptJp} />
                </div>

                {/* Options */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {currentEntry.question.options.map((opt) => {
                    const isRevealed = selectedKey !== null;
                    const isSelected = selectedKey === opt.key;
                    const isCorrect = opt.key === currentEntry.question.correctKey;

                    let style =
                      'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40';
                    let badge = 'bg-slate-100 text-slate-600';

                    if (isRevealed) {
                      if (isCorrect) {
                        style = 'border-emerald-400 bg-emerald-50/80 text-emerald-950';
                        badge = 'bg-emerald-600 text-white';
                      } else if (isSelected) {
                        style = 'border-rose-300 bg-rose-50/80 text-rose-950';
                        badge = 'bg-rose-600 text-white';
                      } else {
                        style = 'border-slate-100 bg-slate-50/50 text-slate-500';
                        badge = 'bg-slate-200 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={isRevealed}
                        onClick={() => handleChooseOption(opt.key)}
                        className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${style}`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold uppercase ${badge}`}
                        >
                          {opt.key}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="jp-question-line text-sm sm:text-base">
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

                {/* Revealed explanation & SRS rating buttons */}
                {selectedKey !== null && (
                  <div className="mt-5 space-y-4">
                    <div
                      className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
                        selectedKey === currentEntry.question.correctKey
                          ? 'bg-emerald-50 text-emerald-800'
                          : 'bg-rose-50 text-rose-800'
                      }`}
                    >
                      {selectedKey === currentEntry.question.correctKey ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          Chính xác! Đánh giá độ nhớ để lên lịch ôn tiếp theo:
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" />
                          Chưa đúng (Đáp án: {currentEntry.question.correctKey.toUpperCase()}) — xem kỹ giải thích rồi hẹn ôn lại:
                        </>
                      )}
                    </div>

                    <div className="space-y-3 rounded-xl border border-indigo-100 bg-slate-50/90 p-4 text-sm text-slate-700">
                      {currentEntry.question.translationVi && (
                        <div className="flex items-start gap-2">
                          <Languages className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                          <div>
                            <strong className="text-slate-900">Dịch nghĩa: </strong>
                            {currentEntry.question.translationVi}
                          </div>
                        </div>
                      )}
                      <div className="flex items-start gap-2">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                        <div className="space-y-1.5">
                          {currentEntry.question.grammarPoint && (
                            <div className="inline-block rounded-md border border-amber-200/70 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">
                              Điểm trọng tâm: {currentEntry.question.grammarPoint}
                            </div>
                          )}
                          <p className="leading-relaxed">{currentEntry.question.explanationVi}</p>
                        </div>
                      </div>

                      {/* Full option-by-option breakdown */}
                      <div className="border-t border-slate-200/80 pt-3">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                          Phân tích từng phương án
                        </p>
                        <ul className="space-y-1.5 text-xs sm:text-sm">
                          {currentEntry.question.options.map((opt) => {
                            const isRight = opt.key === currentEntry.question.correctKey;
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
                                    isRight ? 'font-medium text-emerald-900' : 'text-slate-600'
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

                    {/* SRS Schedule Action Buttons */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => handleCommitOutcome('again')}
                        className="flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700 transition-colors hover:bg-rose-100"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Chưa chắc · Nhắc lại sau 1 ngày
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCommitOutcome('good')}
                        className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Đã nhớ · Lên mốc sau {getIntervalDaysForBox(currentEntry.card.box)} ngày
                      </button>
                    </div>
                  </div>
                )}
              </article>
            </div>
          )}
        </>
      )}

      {/* TAB 2: SCHEDULE OVERVIEW */}
      {tab === 'schedule' && (
        <div className="space-y-3">
          {filteredTracked.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              Chưa có thẻ nào trong lịch trình SRS ở mục đang chọn.
            </div>
          ) : (
            filteredTracked.map(({ id, card, question }) => {
              const due = isSrsDue(card, now);
              return (
                <div
                  key={id}
                  className={`flex flex-col justify-between gap-3 rounded-2xl border bg-white p-4 shadow-xs sm:flex-row sm:items-center ${
                    due ? 'border-rose-200' : 'border-slate-200'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-700">
                        {question.bookShortName}
                      </span>
                      <span className="rounded bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">
                        {question.sectionLabel} · Câu {question.questionNumber}
                      </span>
                      <span className="rounded-full bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700">
                        {getBoxLabelVi(card.box)}
                      </span>
                      <span
                        className={`font-semibold ${due ? 'text-rose-600' : 'text-emerald-600'}`}
                      >
                        {formatNextReviewVi(card.nextReviewAt, now)}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-500">
                      {question.unitTitleVi}
                    </p>
                    <p className="jp-question-line truncate text-sm font-medium text-slate-900">
                      <FuriganaText text={question.promptJp} />
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeSrsItem(id)}
                    title="Gỡ khỏi lịch ôn SRS"
                    className="inline-flex shrink-0 items-center gap-1 self-end rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 sm:self-center"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Gỡ
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
