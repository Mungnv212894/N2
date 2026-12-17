import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, FileText, Search } from 'lucide-react';
import type { BookMeta, StudyUnit } from '../types/content';
import { useStudy } from '../context/StudyContext';
import { FuriganaText } from '../components/common/FuriganaText';
import { stripFuriganaMarkup } from '../utils/furigana';

interface BookDetailPageProps {
  book: BookMeta;
  onBack: () => void;
  onSelectUnit: (unit: StudyUnit) => void;
}

function getUnitQuestionIds(unit: StudyUnit): string[] {
  if (unit.kind === 'quiz' || unit.kind === 'kanji') {
    return unit.sections.flatMap((s) => s.questions.map((q) => q.id));
  }
  if (unit.kind === 'listening') {
    return unit.tracks.flatMap((t) => t.questions.map((q) => q.id));
  }
  return unit.passages.flatMap((p) => p.questions.map((q) => q.id));
}

export const BookDetailPage: React.FC<BookDetailPageProps> = ({
  book,
  onBack,
  onSelectUnit,
}) => {
  const { state } = useStudy();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all');

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return book.units.filter((unit) => {
      if (q) {
        const hay = `${stripFuriganaMarkup(unit.titleJp)} ${unit.titleVi} ${unit.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (statusFilter !== 'all') {
        const qIds = getUnitQuestionIds(unit);
        const answered = qIds.filter((id) => Boolean(state.answers[id])).length;
        const isDone = qIds.length > 0 && answered === qIds.length;
        if (statusFilter === 'done' && !isDone) return false;
        if (statusFilter === 'todo' && isDone) return false;
      }
      return true;
    });
  }, [book.units, searchQuery, statusFilter, state.answers]);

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

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
          {book.category}
        </span>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">{book.titleVi}</h1>
        <p className="jp-question-line mt-1 text-sm text-slate-500">
          <FuriganaText text={book.titleJp} />
        </p>
        <p className="mt-3 text-sm text-slate-600">{book.descriptionVi}</p>
        <p className="mt-2 text-xs text-slate-400">Nguồn PDF: {book.pdfFilename}</p>
      </div>

      {/* Search & Status Filter */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Mục lục bài học ({filteredUnits.length}/{book.units.length})
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm bài, mẫu câu, unit..."
              className="w-full rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none"
            />
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 text-xs font-semibold">
            {(
              [
                { id: 'all', label: 'Tất cả' },
                { id: 'todo', label: 'Chưa xong' },
                { id: 'done', label: 'Đã xong' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`rounded-lg px-2.5 py-1 transition-colors ${
                  statusFilter === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Ready Units */}
      <div className="space-y-3">
        {filteredUnits.map((unit) => {
          const qIds = getUnitQuestionIds(unit);
          const answered = qIds.filter((id) => Boolean(state.answers[id])).length;
          const correct = qIds.filter((id) => state.answers[id]?.isCorrect).length;

          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => onSelectUnit(unit)}
              className="group flex w-full flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-all hover:border-indigo-300 hover:shadow-sm sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <FileText className="h-3.5 w-3.5" />
                  <span>{unit.sourcePages}</span>
                </div>
                <h3 className="jp-question-line text-base font-bold text-slate-900 group-hover:text-indigo-700">
                  <FuriganaText text={unit.titleJp} />
                </h3>
                <p className="text-sm font-medium text-slate-700">{unit.titleVi}</p>
                <p className="text-xs text-slate-500">{unit.subtitle}</p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <div className="text-right text-xs">
                  <div className="font-bold text-slate-800">
                    {answered}/{qIds.length} câu
                  </div>
                  {answered > 0 && (
                    <div className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {correct} đúng
                    </div>
                  )}
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Upcoming roadmap (only shown if any remain) */}
      {book.upcomingUnits.length > 0 && (
        <>
          <h2 className="mb-3 mt-8 text-sm font-bold uppercase tracking-wider text-slate-500">
            Lộ trình các chương tiếp theo
          </h2>
          <div className="space-y-2">
            {book.upcomingUnits.map((u, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-500"
              >
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="font-medium text-slate-700">{u.title}</span>
                </div>
                <span className="shrink-0 text-xs text-slate-400">{u.sourcePages}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
