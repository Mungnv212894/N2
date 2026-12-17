import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCheck,
  Eye,
  FileText,
  Filter,
  Flame,
  GitCompare,
  Layers,
  RotateCcw,
  Shuffle,
  Sparkles,
  Star,
} from 'lucide-react';
import type { BookMeta, KanjiUnit } from '../../types/content';
import { useStudy } from '../../context/StudyContext';
import { FuriganaText } from '../common/FuriganaText';
import { QuestionCard } from '../quiz/QuestionCard';

interface KanjiStudyViewProps {
  book: BookMeta;
  unit: KanjiUnit;
  onBack: () => void;
}

type KanjiTab = 'cards' | 'confusable' | 'quiz';

export const KanjiStudyView: React.FC<KanjiStudyViewProps> = ({ book, unit, onBack }) => {
  const { state, recordAnswer, clearUnitAnswers, toggleHardKanji, isHardKanji } = useStudy();
  const [activeTab, setActiveTab] = useState<KanjiTab>('cards');

  // Flashcard state
  const [cardMode, setCardMode] = useState<'flashcard' | 'grid'>('flashcard');
  const [onlyHardCards, setOnlyHardCards] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);

  // Quiz state
  const [quizMode, setQuizMode] = useState<'instant' | 'exam'>('instant');
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [questionFilter, setQuestionFilter] = useState<'all' | 'wrong' | 'unanswered'>('all');
  const [streak, setStreak] = useState(0);
  const [optionShuffleSeed, setOptionShuffleSeed] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(`jlpt_n2_kanji_seed_${unit.id}`);
      return saved ? Math.max(0, Number(saved) || 0) : 0;
    } catch {
      return 0;
    }
  });

  const bumpOptionShuffle = () => {
    setOptionShuffleSeed((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem(`jlpt_n2_kanji_seed_${unit.id}`, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const visibleCards = useMemo(() => {
    let list = unit.kanjiCards;
    if (shuffledOrder) {
      const map = new Map(list.map((c) => [c.id, c]));
      list = shuffledOrder.map((id) => map.get(id)).filter((c): c is NonNullable<typeof c> => Boolean(c));
    }
    if (onlyHardCards) {
      list = list.filter((c) => isHardKanji(c.id));
    }
    return list;
  }, [unit.kanjiCards, shuffledOrder, onlyHardCards, isHardKanji]);

  const safeCardIdx = visibleCards.length > 0 ? Math.min(cardIndex, visibleCards.length - 1) : 0;
  const currentCard = visibleCards[safeCardIdx];

  const groupedByTopic = useMemo(() => {
    const groups = new Map<string, typeof visibleCards>();
    for (const card of visibleCards) {
      const arr = groups.get(card.topicVi) ?? [];
      arr.push(card);
      groups.set(card.topicVi, arr);
    }
    return Array.from(groups.entries());
  }, [visibleCards]);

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
  }, [unit.sections, questionFilter, state.answers]);

  const handleShuffle = () => {
    const ids = [...unit.kanjiCards.map((c) => c.id)];
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handleAnswer = (qId: string, selectedKey: string, correctKey: string) => {
    const isCorrect = selectedKey === correctKey;
    recordAnswer(qId, selectedKey, isCorrect);
    setStreak((prev) => (isCorrect ? prev + 1 : 0));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-rose-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại {book.shortName}
      </button>

      {/* Unit Header */}
      <div className="mb-6 rounded-2xl border border-rose-200/80 bg-gradient-to-br from-rose-50/70 via-white to-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-rose-600">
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
            <p className="text-sm font-medium text-slate-700">{unit.titleVi}</p>
            <p className="text-xs text-slate-500">{unit.subtitle}</p>
          </div>

          {/* Quick Stats */}
          <div className="flex items-center gap-3 rounded-xl border border-rose-100 bg-white px-4 py-2.5 shadow-2xs">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Kanji
              </div>
              <div className="text-lg font-bold text-rose-600">{unit.kanjiCards.length} chữ</div>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Bài tập
              </div>
              <div className="text-lg font-bold text-slate-900">
                {stats.answered}/{stats.total}
              </div>
            </div>
            {streak >= 2 && (
              <>
                <div className="h-8 w-px bg-slate-200" />
                <div className="flex items-center gap-1 text-amber-600">
                  <Flame className="h-4 w-4 fill-amber-500" />
                  <span className="text-base font-bold">{streak}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 3 Main Tabs */}
        <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('cards')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all sm:text-sm ${
              activeTab === 'cards'
                ? 'bg-white text-rose-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Thẻ Kanji ({unit.kanjiCards.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('confusable')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all sm:text-sm ${
              activeTab === 'confusable'
                ? 'bg-white text-rose-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GitCompare className="h-4 w-4" />
            <span>Giống nhau hay nhầm ({unit.confusableGroups.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all sm:text-sm ${
              activeTab === 'quiz'
                ? 'bg-white text-rose-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>Bài tập ({stats.total})</span>
          </button>
        </div>
      </div>

      {/* TAB 1: FLASHCARDS & TOPIC GRID */}
      {activeTab === 'cards' && (
        <div className="space-y-5">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setCardMode('flashcard')}
                className={`rounded-lg px-3 py-1.5 transition-colors ${
                  cardMode === 'flashcard'
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Lật thẻ nhanh
              </button>
              <button
                type="button"
                onClick={() => setCardMode('grid')}
                className={`rounded-lg px-3 py-1.5 transition-colors ${
                  cardMode === 'grid'
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Xem bảng theo chủ đề
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setOnlyHardCards((v) => !v);
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  onlyHardCards
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Star className={`h-3.5 w-3.5 ${onlyHardCards ? 'fill-amber-400 text-amber-500' : ''}`} />
                Chỉ chữ hay quên
              </button>
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Xáo trộn
              </button>
            </div>
          </div>

          {visibleCards.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <Sparkles className="mx-auto mb-2 h-8 w-8 text-emerald-500" />
              <p className="font-semibold text-slate-800">
                Chưa có chữ nào được đánh dấu &ldquo;Hay quên&rdquo; trong chương này!
              </p>
              <button
                type="button"
                onClick={() => setOnlyHardCards(false)}
                className="mt-3 text-sm font-semibold text-rose-600 hover:underline"
              >
                Xem lại tất cả chữ Kanji
              </button>
            </div>
          ) : cardMode === 'flashcard' && currentCard ? (
            <div className="mx-auto max-w-xl space-y-4">
              {/* Interactive Card */}
              <div
                onClick={() => setIsFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsFlipped((f) => !f);
                  }
                }}
                className="cursor-pointer rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-rose-300 sm:p-8"
              >
                <div className="mb-4 flex items-center justify-between text-xs">
                  <span className="rounded-full bg-rose-50 px-2.5 py-1 font-bold text-rose-700">
                    {currentCard.topicVi}
                  </span>
                  <span className="font-semibold text-slate-400">
                    Thẻ {safeCardIdx + 1} / {visibleCards.length}
                  </span>
                </div>

                {/* Front: Big Kanji */}
                <div className="py-4 text-center">
                  <div className="font-jp text-7xl font-bold tracking-tight text-slate-900 sm:text-8xl">
                    {currentCard.char}
                  </div>
                  {!isFlipped ? (
                    <p className="mt-4 text-xs font-medium text-slate-400">
                      Bấm vào thẻ để xem Âm Hán Việt, cách đọc &amp; từ ghép mẫu
                    </p>
                  ) : (
                    <div className="mt-5 space-y-4 border-t border-slate-100 pt-5 text-left">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                            Âm Hán Việt:
                          </span>{' '}
                          <span className="text-lg font-extrabold text-slate-900">
                            {currentCard.hanViet}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-slate-600">
                          {currentCard.meaningVi}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2 rounded-xl bg-slate-50 p-3 text-xs sm:grid-cols-2 sm:text-sm">
                        <div>
                          <span className="font-bold text-indigo-600">On: </span>
                          <span className="font-jp text-slate-800">
                            {currentCard.onyomi || '—'}
                          </span>
                        </div>
                        <div>
                          <span className="font-bold text-emerald-600">Kun: </span>
                          <span className="font-jp text-slate-800">
                            {currentCard.kunyomi || '—'}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          Từ ghép hay gặp trong sách
                        </div>
                        {currentCard.examples.map((ex, i) => (
                          <div
                            key={i}
                            className="flex items-baseline justify-between gap-3 rounded-lg bg-rose-50/40 px-3 py-1.5 text-sm"
                          >
                            <span className="jp-question-line font-semibold text-slate-900">
                              <FuriganaText text={ex.word} />
                            </span>
                            <span className="text-xs text-slate-600">{ex.meaningVi}</span>
                          </div>
                        ))}
                      </div>

                      {currentCard.memoryTipVi && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50/60 px-3 py-2 text-xs text-amber-900">
                          <strong>Mẹo nhớ:</strong> {currentCard.memoryTipVi}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Card Controls */}
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((i) => (i > 0 ? i - 1 : visibleCards.length - 1));
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Trước
                </button>

                <button
                  type="button"
                  onClick={() => toggleHardKanji(currentCard.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors ${
                    isHardKanji(currentCard.id)
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Star
                    className={`h-4 w-4 ${
                      isHardKanji(currentCard.id) ? 'fill-amber-400 text-amber-500' : ''
                    }`}
                  />
                  {isHardKanji(currentCard.id) ? 'Đã đánh dấu hay quên' : 'Đánh dấu hay quên'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((i) => (i + 1) % visibleCards.length);
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-rose-700"
                >
                  Tiếp
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Grid View Grouped by Topic */
            <div className="space-y-6">
              {groupedByTopic.map(([topic, cards]) => (
                <div key={topic} className="space-y-3">
                  <h3 className="text-sm font-bold text-rose-700">{topic}</h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {cards.map((c) => {
                      const hard = isHardKanji(c.id);
                      return (
                        <div
                          key={c.id}
                          className={`rounded-2xl border bg-white p-4 shadow-xs ${
                            hard ? 'border-amber-300 bg-amber-50/20' : 'border-slate-200'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-baseline gap-2.5">
                              <span className="font-jp text-3xl font-bold text-slate-900">
                                {c.char}
                              </span>
                              <div>
                                <div className="text-xs font-extrabold text-rose-600">
                                  {c.hanViet}
                                </div>
                                <div className="text-xs text-slate-600">{c.meaningVi}</div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleHardKanji(c.id)}
                              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                              title="Đánh dấu chữ hay quên"
                            >
                              <Star
                                className={`h-4 w-4 ${hard ? 'fill-amber-400 text-amber-500' : ''}`}
                              />
                            </button>
                          </div>

                          <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600">
                            {c.onyomi && (
                              <span>
                                <strong className="text-indigo-600">On:</strong> {c.onyomi}
                              </span>
                            )}
                            {c.kunyomi && (
                              <span>
                                <strong className="text-emerald-600">Kun:</strong> {c.kunyomi}
                              </span>
                            )}
                          </div>

                          <div className="mt-2.5 space-y-1 border-t border-slate-100 pt-2">
                            {c.examples.slice(0, 3).map((ex, i) => (
                              <div key={i} className="flex items-baseline justify-between gap-2 text-xs">
                                <span className="jp-question-line font-medium text-slate-800">
                                  <FuriganaText text={ex.word} />
                                </span>
                                <span className="truncate text-slate-500">{ex.meaningVi}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: CONFUSABLE KANJI PAIRS */}
      {activeTab === 'confusable' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-sm text-amber-950">
            <strong>Mẹo chống nhầm mặt chữ:</strong> Đừng học từng chữ rời rạc — hãy đặt các chữ có hình dáng na ná cạnh nhau để não bắt ngay <strong>bộ thủ khác biệt</strong>!
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {unit.confusableGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <h3 className="text-sm font-bold text-slate-900">{group.title}</h3>

                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {group.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-center"
                    >
                      <div className="font-jp text-4xl font-bold text-slate-900">{item.char}</div>
                      <div className="mt-1 text-xs font-extrabold text-rose-600">
                        {item.hanViet}
                      </div>
                      <div className="mt-1 inline-block rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                        {item.radicalDiff}
                      </div>
                      <div className="mt-1.5 text-xs font-semibold text-slate-800">
                        <FuriganaText text={item.keyword} />
                      </div>
                      <div className="text-[11px] text-slate-500">{item.meaningVi}</div>
                    </div>
                  ))}
                </div>

                <p className="mt-3 rounded-xl bg-rose-50/60 px-3 py-2 text-xs leading-relaxed text-slate-700">
                  <strong className="text-rose-700">Phân biệt nhanh:</strong> {group.tipVi}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: QUIZ EXERCISES */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setQuizMode('instant')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  quizMode === 'instant'
                    ? 'bg-white text-rose-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Luyện tập (Xem giải ngay)
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuizMode('exam');
                  setExamSubmitted(false);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  quizMode === 'exam'
                    ? 'bg-white text-rose-700 shadow-xs'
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
                onClick={() => setQuestionFilter((f) => (f === 'wrong' ? 'all' : 'wrong'))}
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
                onClick={bumpOptionShuffle}
                title="Đảo vị trí đáp án A/B/C/D khác lần trước để tránh học vẹt vị trí"
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  optionShuffleSeed > 0
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Shuffle className="h-3.5 w-3.5" />
                Đảo đáp án{optionShuffleSeed > 0 ? ` (#${optionShuffleSeed})` : ''}
              </button>
              <button
                type="button"
                onClick={() => {
                  clearUnitAnswers(allQuestionIds);
                  setExamSubmitted(false);
                  setShowAllAnswers(false);
                  setQuestionFilter('all');
                  setStreak(0);
                  bumpOptionShuffle();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Làm lại &amp; Đảo đáp án
              </button>
            </div>
          </div>

          {visibleSections.map((section) => (
            <section key={section.id} className="space-y-4">
              <div className="rounded-xl border border-rose-100 bg-rose-50/50 px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-rose-600 px-2 py-0.5 text-xs font-bold text-white">
                    Phần {section.code}
                  </span>
                  {section.focusTag && (
                    <span className="text-xs font-semibold text-rose-800">{section.focusTag}</span>
                  )}
                </div>
                <p className="jp-question-line mt-1.5 text-sm font-medium text-slate-900">
                  <FuriganaText text={section.instructionJp} />
                </p>
                <p className="mt-0.5 text-xs text-slate-600">{section.instructionVi}</p>
              </div>

              <div className="space-y-4">
                {section.questions.map((q) => {
                  const rec = state.answers[q.id];
                  const isRevealed =
                    showAllAnswers || (quizMode === 'instant' ? Boolean(rec) : examSubmitted);
                  return (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      sectionCode={section.code}
                      selectedKey={rec?.selectedKey}
                      isRevealed={isRevealed}
                      optionShuffleSeed={optionShuffleSeed}
                      onSelect={(key) => handleAnswer(q.id, key, q.correctKey)}
                    />
                  );
                })}
              </div>
            </section>
          ))}

          {quizMode === 'exam' && !examSubmitted && (
            <div className="sticky bottom-4 flex justify-center">
              <button
                type="button"
                onClick={() => setExamSubmitted(true)}
                className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/25 hover:bg-rose-700"
              >
                <CheckCheck className="h-4 w-4" />
                Nộp bài &amp; Xem giải thích ({stats.answered}/{stats.total})
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
