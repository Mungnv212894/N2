import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpenText,
  Brain,
  CheckCircle2,
  Grid2x2,
  Headphones,
  Languages,
  Layers,
  Sparkles,
} from 'lucide-react';
import { BOOKS, getBookQuestionIds } from '../data/books';
import type { BookMeta } from '../types/content';
import { useStudy } from '../context/StudyContext';
import { FuriganaText } from '../components/common/FuriganaText';
import { isSrsDue } from '../utils/srs';

interface DashboardPageProps {
  onOpenBook: (book: BookMeta) => void;
  onQuickStartUnit: (book: BookMeta, unitId: string) => void;
  onOpenSrs: () => void;
}

const ACCENT_STYLES: Record<
  BookMeta['accentColor'],
  { badge: string; border: string; bar: string; iconBg: string; button: string }
> = {
  emerald: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    border: 'hover:border-emerald-300',
    bar: 'bg-emerald-500',
    iconBg: 'bg-emerald-100 text-emerald-700',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  indigo: {
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    border: 'hover:border-indigo-300',
    bar: 'bg-indigo-600',
    iconBg: 'bg-indigo-100 text-indigo-700',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  amber: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    border: 'hover:border-amber-300',
    bar: 'bg-amber-500',
    iconBg: 'bg-amber-100 text-amber-700',
    button: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
  rose: {
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    border: 'hover:border-rose-300',
    bar: 'bg-rose-500',
    iconBg: 'bg-rose-100 text-rose-700',
    button: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  sky: {
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
    border: 'hover:border-sky-300',
    bar: 'bg-sky-500',
    iconBg: 'bg-sky-100 text-sky-700',
    button: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
};

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onOpenBook,
  onQuickStartUnit,
  onOpenSrs,
}) => {
  const { state } = useStudy();

  const totalQuestions = BOOKS.reduce((acc, b) => acc + getBookQuestionIds(b).length, 0);
  const totalAnswered = Object.keys(state.answers).length;
  const totalCorrect = Object.values(state.answers).filter((a) => a.isCorrect).length;
  const srsTrackedCount = Object.keys(state.srs).length;
  const srsDueCount = Object.values(state.srs).filter((c) => isSrsDue(c)).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero Banner */}
      <section className="mb-8 rounded-3xl border border-slate-200/80 bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Hệ thống luyện thi JLPT N2 chuẩn từ 3 bộ sách gốc
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Luyện bài tập Từ vựng, Ngữ pháp &amp; Đọc hiểu N2 chuyên sâu
            </h1>
            <p className="text-sm leading-relaxed text-indigo-100 sm:text-base">
              Tách riêng bài tập có giải thích chi tiết từng đáp án cho <strong>Mimi Goi</strong> &amp;{' '}
              <strong>Shin Kanzen Bunpou</strong>; dịch full song ngữ từng câu &amp; highlight dẫn chứng cho{' '}
              <strong>Shin Kanzen Dokkai</strong>. Bật/tắt <strong>Furigana</strong> ngay trên thanh công cụ.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur-xs sm:min-w-[300px]">
            <div>
              <div className="text-xs text-indigo-200">Tổng câu</div>
              <div className="mt-0.5 text-2xl font-bold">{totalQuestions}</div>
            </div>
            <div>
              <div className="text-xs text-indigo-200">Đã làm</div>
              <div className="mt-0.5 text-2xl font-bold">{totalAnswered}</div>
            </div>
            <div>
              <div className="text-xs text-indigo-200">Chính xác</div>
              <div className="mt-0.5 text-2xl font-bold text-emerald-300">
                {totalAnswered > 0 ? `${Math.round((totalCorrect / totalAnswered) * 100)}%` : '—'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SRS Today Quick Banner */}
      <section className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-indigo-200/80 bg-white p-5 shadow-xs sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
            <Brain className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">
                Ôn tập thông minh SRS (1 → 3 → 7 ngày)
              </h2>
              {srsDueCount > 0 ? (
                <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-700">
                  {srsDueCount} câu đến hạn hôm nay
                </span>
              ) : (
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                  {srsTrackedCount > 0 ? 'Đã xong hôm nay' : 'Tự động kích hoạt khi làm bài'}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
              Câu làm sai tự động lên lịch nhắc lại đúng lúc sắp quên ({srsTrackedCount} thẻ đang theo dõi).
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenSrs}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-indigo-700"
        >
          <span>{srsDueCount > 0 ? `Vào ôn ${srsDueCount} câu ngay` : 'Mở lịch SRS'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>

      {/* Books Grid */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Tủ sách ôn luyện ({BOOKS.length} cuốn)</h2>
        <span className="text-xs font-medium text-slate-500">
          Dữ liệu đối chiếu trực tiếp từ đáp án chính thức trong sách
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {BOOKS.map((book) => {
          const styles = ACCENT_STYLES[book.accentColor];
          const qIds = getBookQuestionIds(book);
          const answeredCount = qIds.filter((id) => Boolean(state.answers[id])).length;
          const correctCount = qIds.filter((id) => state.answers[id]?.isCorrect).length;
          const pct = qIds.length > 0 ? Math.round((answeredCount / qIds.length) * 100) : 0;
          const firstUnit = book.units[0];

          const Icon =
            book.id === 'mimi-goi'
              ? Languages
              : book.id === 'shinkanzen-bunpou'
                ? Layers
                : book.id === 'kanji-master'
                  ? Grid2x2
                  : book.id === 'shinkanzen-choukai'
                    ? Headphones
                    : BookOpenText;

          return (
            <article
              key={book.id}
              className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all ${styles.border}`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${styles.iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${styles.badge}`}
                  >
                    {book.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900">{book.titleVi}</h3>
                <p className="jp-question-line mt-1 text-xs text-slate-500">
                  <FuriganaText text={book.titleJp} />
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{book.descriptionVi}</p>
              </div>

              <div className="mt-5 space-y-4 border-t border-slate-100 pt-4">
                {/* Progress */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-600">
                      Tiến độ: {answeredCount}/{qIds.length} câu
                    </span>
                    <span className="font-semibold text-slate-800">
                      {answeredCount > 0 ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {correctCount} đúng
                        </span>
                      ) : (
                        `${book.units.length} bài sẵn sàng`
                      )}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${styles.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {firstUnit && (
                    <button
                      type="button"
                      onClick={() => onQuickStartUnit(book, firstUnit.id)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-colors ${styles.button}`}
                    >
                      <span>
                        {book.id === 'shinkanzen-dokkai'
                          ? 'Vào ôn đọc hiểu'
                          : book.id === 'kanji-master'
                            ? 'Học Kanji ngay'
                            : book.id === 'shinkanzen-choukai'
                              ? 'Vào luyện nghe'
                              : 'Làm bài ngay'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenBook(book)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <BookMarked className="h-3.5 w-3.5" />
                    Mục lục
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
