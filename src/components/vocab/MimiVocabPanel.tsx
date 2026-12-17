import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Layers,
  Search,
  Shuffle,
  Sparkles,
  Star,
} from 'lucide-react';
import type { VocabEntry } from '../../types/content';
import { useStudy } from '../../context/StudyContext';
import { FuriganaText } from '../common/FuriganaText';
import { stripFuriganaMarkup } from '../../utils/furigana';

interface MimiVocabPanelProps {
  entries: VocabEntry[];
}

const RELATION_META = [
  { key: 'collocations', code: '連', label: 'Cụm đi kèm', badge: 'bg-sky-600 text-white', box: 'bg-sky-50/70 border-sky-100 text-sky-950' },
  { key: 'compounds', code: '合', label: 'Từ ghép', badge: 'bg-indigo-600 text-white', box: 'bg-indigo-50/70 border-indigo-100 text-indigo-950' },
  { key: 'synonyms', code: '類', label: 'Đồng nghĩa', badge: 'bg-emerald-600 text-white', box: 'bg-emerald-50/70 border-emerald-100 text-emerald-950' },
  { key: 'antonyms', code: '対', label: 'Trái nghĩa', badge: 'bg-rose-600 text-white', box: 'bg-rose-50/70 border-rose-100 text-rose-950' },
  { key: 'related', code: '関', label: 'Liên quan', badge: 'bg-slate-600 text-white', box: 'bg-slate-100/80 border-slate-200 text-slate-800' },
  { key: 'idioms', code: '慣', label: 'Quán ngữ', badge: 'bg-amber-600 text-white', box: 'bg-amber-50/70 border-amber-100 text-amber-950' },
] as const;

export const MimiVocabPanel: React.FC<MimiVocabPanelProps> = ({ entries }) => {
  const { settings, toggleHardVocab, isHardVocab } = useStudy();
  const [viewMode, setViewMode] = useState<'book' | 'flashcard'>('book');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyHard, setOnlyHard] = useState(false);

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledNums, setShuffledNums] = useState<number[] | null>(null);

  const filteredEntries = useMemo(() => {
    let list = entries;
    if (shuffledNums && viewMode === 'flashcard') {
      const map = new Map(entries.map((e) => [e.number, e]));
      list = shuffledNums
        .map((n) => map.get(n))
        .filter((x): x is VocabEntry => Boolean(x));
    }
    if (onlyHard) {
      list = list.filter((e) => isHardVocab(e.number));
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((e) => {
        const hay = [
          String(e.number),
          e.word,
          e.reading,
          e.meaningVi,
          ...(e.synonyms ?? []),
          ...(e.antonyms ?? []),
          ...(e.collocations ?? []),
          ...(e.compounds ?? []),
          ...(e.related ?? []),
          ...(e.idioms ?? []),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q) || stripFuriganaMarkup(hay).includes(q);
      });
    }
    return list;
  }, [entries, shuffledNums, viewMode, onlyHard, searchQuery, isHardVocab]);

  const hardCount = useMemo(
    () => entries.filter((e) => isHardVocab(e.number)).length,
    [entries, isHardVocab]
  );

  const safeIdx = filteredEntries.length > 0 ? Math.min(cardIndex, filteredEntries.length - 1) : 0;
  const currentCard = filteredEntries[safeIdx];

  const handleShuffle = () => {
    const nums = entries.map((e) => e.number);
    for (let i = nums.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
    setShuffledNums(nums);
    setCardIndex(0);
    setIsFlipped(false);
    setViewMode('flashcard');
  };

  const wordTextSize = settings.fontSize === 'large' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl';
  const exTextSize = settings.fontSize === 'large' ? 'text-base sm:text-lg' : 'text-sm sm:text-[15.5px]';

  return (
    <div className="space-y-5">
      {/* Controls Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-emerald-200/80 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setViewMode('book')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-all ${
              viewMode === 'book'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Đọc sách ({filteredEntries.length} từ)
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('flashcard');
              setIsFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-all ${
              viewMode === 'flashcard'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Lật Flashcard
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCardIndex(0);
              }}
              placeholder="Tìm số, Kanji, nghĩa Việt..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setOnlyHard((v) => !v);
              setCardIndex(0);
              setIsFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              onlyHard
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Star className={`h-3.5 w-3.5 ${onlyHard ? 'fill-amber-400 text-amber-500' : ''}`} />
            Hay quên ({hardCount})
          </button>

          {viewMode === 'flashcard' && (
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Xáo trộn
            </button>
          )}
        </div>
      </div>

      {/* Empty state */}
      {filteredEntries.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Sparkles className="mx-auto mb-2 h-8 w-8 text-emerald-500" />
          <p className="font-semibold text-slate-800">Không tìm thấy từ vựng phù hợp!</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setOnlyHard(false);
            }}
            className="mt-2 text-xs font-semibold text-emerald-600 hover:underline"
          >
            Xóa bộ lọc để xem toàn bộ từ
          </button>
        </div>
      ) : viewMode === 'flashcard' && currentCard ? (
        /* FLASHCARD MODE */
        <div className="mx-auto max-w-2xl space-y-4">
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
            className="cursor-pointer rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-400 sm:p-8"
          >
            <div className="mb-4 flex items-center justify-between text-xs">
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700">
                Từ #{currentCard.number}
              </span>
              <span className="font-semibold text-slate-400">
                Thẻ {safeIdx + 1} / {filteredEntries.length}
              </span>
            </div>

            <div className="py-4 text-center">
              <div className="font-jp text-4xl font-bold text-slate-900 sm:text-5xl">
                {currentCard.word}
              </div>
              {settings.showFurigana && !isFlipped && (
                <div className="mt-2 font-jp text-base font-medium text-indigo-600">
                  {currentCard.reading}
                </div>
              )}

              {!isFlipped ? (
                <p className="mt-5 text-xs font-medium text-slate-400">
                  Bấm vào thẻ để xem nghĩa tiếng Việt, ví dụ &amp; đồng nghĩa / trái nghĩa
                </p>
              ) : (
                <div className="mt-5 space-y-4 border-t border-slate-100 pt-5 text-left">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-jp text-lg font-bold text-indigo-600">
                      {currentCard.reading}
                    </span>
                    <span className="text-base font-bold text-emerald-800">
                      {currentCard.meaningVi}
                    </span>
                  </div>

                  {/* Examples */}
                  <div className="space-y-2">
                    {currentCard.examples.map((ex, i) => (
                      <div key={i} className="rounded-xl bg-slate-50 px-3.5 py-2.5">
                        <p className={`jp-question-line text-slate-900 ${exTextSize}`}>
                          <FuriganaText text={ex.jp} />
                        </p>
                        <p className="mt-1 text-xs text-slate-600">{ex.vi}</p>
                      </div>
                    ))}
                  </div>

                  {/* Relations */}
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {RELATION_META.map((rel) => {
                      const items = currentCard[rel.key];
                      if (!items || items.length === 0) return null;
                      return (
                        <div
                          key={rel.key}
                          className={`rounded-xl border px-3 py-2 text-xs ${rel.box}`}
                        >
                          <div className="mb-1 flex items-center gap-1.5">
                            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${rel.badge}`}>
                              {rel.code}
                            </span>
                            <span className="font-bold">{rel.label}</span>
                          </div>
                          <div className="jp-question-line leading-relaxed">
                            <FuriganaText text={items.join(' · ')} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setCardIndex((i) => (i > 0 ? i - 1 : filteredEntries.length - 1));
                setIsFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Trước
            </button>

            <button
              type="button"
              onClick={() => toggleHardVocab(currentCard.number)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors ${
                isHardVocab(currentCard.number)
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Star
                className={`h-4 w-4 ${
                  isHardVocab(currentCard.number) ? 'fill-amber-400 text-amber-500' : ''
                }`}
              />
              {isHardVocab(currentCard.number) ? 'Đã đánh dấu hay quên' : 'Đánh dấu hay quên'}
            </button>

            <button
              type="button"
              onClick={() => {
                setCardIndex((i) => (i + 1) % filteredEntries.length);
                setIsFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
            >
              Tiếp
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        /* BOOK READING MODE (Full Vietnamese Edition) */
        <div className="space-y-3.5">
          {filteredEntries.map((entry) => {
            const hard = isHardVocab(entry.number);
            return (
              <article
                key={entry.number}
                className={`rounded-2xl border bg-white p-5 shadow-xs transition-all ${
                  hard ? 'border-amber-300 bg-amber-50/15' : 'border-slate-200/90'
                }`}
              >
                {/* Top row: #Number + Reading + Kanji + Meaning + Star */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="rounded-lg bg-emerald-50 px-2 py-0.5 text-xs font-extrabold text-emerald-700">
                      #{entry.number}
                    </span>
                    <span className={`font-jp font-bold text-slate-900 ${wordTextSize}`}>
                      {entry.word}
                    </span>
                    <span className="font-jp text-sm font-semibold text-indigo-600">
                      {entry.reading}
                    </span>
                    <span className="text-sm font-bold text-emerald-800 sm:text-base">
                      — {entry.meaningVi}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleHardVocab(entry.number)}
                    title={hard ? 'Bỏ đánh dấu hay quên' : 'Đánh dấu từ hay quên'}
                    className={`shrink-0 rounded-lg p-1.5 transition-colors ${
                      hard
                        ? 'bg-amber-50 text-amber-500'
                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                    }`}
                  >
                    <Star className={`h-4 w-4 ${hard ? 'fill-amber-400' : ''}`} />
                  </button>
                </div>

                {/* Example Sentences */}
                {entry.examples.length > 0 && (
                  <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                    {entry.examples.map((ex, idx) => (
                      <div key={idx} className="rounded-xl bg-slate-50/80 px-3.5 py-2">
                        <p className={`jp-question-line text-slate-900 ${exTextSize}`}>
                          <FuriganaText text={ex.jp} />
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">{ex.vi}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Relations: 連 合 類 対 関 慣 */}
                {RELATION_META.some((r) => (entry[r.key]?.length ?? 0) > 0) && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {RELATION_META.map((rel) => {
                      const items = entry[rel.key];
                      if (!items || items.length === 0) return null;
                      return (
                        <div
                          key={rel.key}
                          className={`inline-flex flex-wrap items-baseline gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs ${rel.box}`}
                        >
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${rel.badge}`}
                            title={rel.label}
                          >
                            {rel.code} {rel.label}
                          </span>
                          <span className="jp-question-line font-medium">
                            <FuriganaText text={items.join(' · ')} />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
