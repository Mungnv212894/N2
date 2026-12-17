import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  FileText,
  Highlighter,
  Languages,
  Library,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Tag,
  XCircle,
} from 'lucide-react';
import type { BookMeta, ReadingUnit } from '../../types/content';
import { useStudy } from '../../context/StudyContext';
import { FuriganaText } from '../common/FuriganaText';

interface DokkaiStudyViewProps {
  book: BookMeta;
  unit: ReadingUnit;
  onBack: () => void;
}

type RightTab = 'questions' | 'translation' | 'structure' | 'vocab';

export const DokkaiStudyView: React.FC<DokkaiStudyViewProps> = ({ book, unit, onBack }) => {
  const { state, settings, toggleBilingualReading, recordAnswer, clearUnitAnswers } = useStudy();
  const [activePassageIdx, setActivePassageIdx] = useState(0);
  const [rightTab, setRightTab] = useState<RightTab>('questions');
  const [showRoleTags, setShowRoleTags] = useState(true);
  const [highlightEvidence, setHighlightEvidence] = useState(false);
  const [expandedSentences, setExpandedSentences] = useState<Record<string, boolean>>({});

  const passage = unit.passages[activePassageIdx];

  const handleResetCurrentPassage = () => {
    clearUnitAnswers(passage.questions.map((q) => q.id));
    setHighlightEvidence(false);
    setExpandedSentences({});
  };

  const handleResetAllPassages = () => {
    clearUnitAnswers(unit.passages.flatMap((p) => p.questions.map((q) => q.id)));
    setHighlightEvidence(false);
    setExpandedSentences({});
  };

  const evidenceSet = useMemo(() => {
    const ids = new Set<string>();
    if (!highlightEvidence) return ids;
    for (const q of passage.questions) {
      for (const sid of q.evidenceSentenceIds) {
        ids.add(sid);
      }
    }
    return ids;
  }, [highlightEvidence, passage]);

  const readingTextSize =
    settings.fontSize === 'large' ? 'text-lg sm:text-[19px]' : 'text-[15.5px] sm:text-base';

  const handlePassageChange = (idx: number) => {
    setActivePassageIdx(idx);
    setHighlightEvidence(false);
    setExpandedSentences({});
  };

  const toggleSentenceTranslation = (sentenceId: string) => {
    setExpandedSentences((prev) => ({
      ...prev,
      [sentenceId]: !prev[sentenceId],
    }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Back */}
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-amber-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại {book.shortName}
      </button>

      {/* Unit Header */}
      <div className="mb-5 rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/80 via-white to-white p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-700">
              <span>{book.shortName}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <FileText className="h-3.5 w-3.5" />
                {unit.sourcePages}
              </span>
            </div>
            <h1 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              <FuriganaText text={unit.titleJp} />
            </h1>
            <p className="mt-0.5 text-sm font-medium text-slate-700">{unit.titleVi}</p>
          </div>

          <button
            type="button"
            onClick={handleResetAllPassages}
            title="Xóa toàn bộ đáp án đã chọn của tất cả bài đọc trong chuyên đề này"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Làm lại cả chuyên đề
          </button>
        </div>

        {/* Core technique intro box */}
        <div className="mt-3 rounded-xl border border-amber-200/70 bg-amber-50/60 p-3.5 text-sm">
          <p className="jp-question-line font-medium text-slate-900">
            <FuriganaText text={unit.introNoteJp} />
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
            {unit.introNoteVi}
          </p>
        </div>

        {/* Passage Selector Tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {unit.passages.map((p, idx) => {
            const isActive = idx === activePassageIdx;
            const answeredAll = p.questions.every((q) => Boolean(state.answers[q.id]));
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handlePassageChange(idx)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? 'border-amber-500 bg-amber-600 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50/40'
                }`}
              >
                <span className="font-jp">{p.badge}</span>
                <span className="hidden max-w-[190px] truncate md:inline">{p.titleVi}</span>
                {answeredAll && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${isActive ? 'text-amber-100' : 'text-emerald-500'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT: Reading Passage */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
            {/* Passage Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5">
              <div>
                <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
                  {passage.badge}
                </span>
                <h2 className="mt-1 text-base font-bold text-slate-900">{passage.titleVi}</h2>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleBilingualReading}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    settings.showBilingualReading
                      ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Languages className="h-3.5 w-3.5" />
                  Song ngữ từng câu
                </button>
                <button
                  type="button"
                  onClick={() => setShowRoleTags((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    showRoleTags
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Tag className="h-3.5 w-3.5" />
                  Nhãn mạch văn
                </button>
                <button
                  type="button"
                  onClick={() => setHighlightEvidence((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    highlightEvidence
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Highlighter className="h-3.5 w-3.5" />
                  Dẫn chứng
                </button>
                <button
                  type="button"
                  onClick={handleResetCurrentPassage}
                  title="Làm lại bài đọc này từ đầu"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại bài này
                </button>
              </div>
            </div>

            {/* Reading Body */}
            <div className="space-y-5 p-5 sm:p-6">
              <p className="text-xs text-slate-500">
                Mẹo: Bấm trực tiếp vào bất kỳ câu tiếng Nhật nào bên dưới để bật/tắt bản dịch tiếng Việt của riêng câu đó.
              </p>

              <div className="space-y-5">
                {passage.paragraphs.map((para, pIdx) => (
                  <div
                    key={para.id}
                    className="space-y-2.5 rounded-xl border border-slate-100 bg-slate-50/40 p-4"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Đoạn {pIdx + 1}
                    </div>
                    <div className="space-y-2.5">
                      {para.sentences.map((s) => {
                        const isEvidence = evidenceSet.has(s.id);
                        const isTranslated =
                          settings.showBilingualReading || Boolean(expandedSentences[s.id]);
                        return (
                          <div
                            key={s.id}
                            onClick={() => toggleSentenceTranslation(s.id)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                toggleSentenceTranslation(s.id);
                              }
                            }}
                            className={`cursor-pointer rounded-xl px-3 py-2 transition-all ${
                              isEvidence
                                ? 'bg-emerald-50 ring-2 ring-emerald-300'
                                : 'hover:bg-indigo-50/40'
                            }`}
                          >
                            {showRoleTags && s.roleTag && (
                              <span className="mb-1 mr-2 inline-block rounded bg-amber-100/90 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                                {s.roleTag}
                              </span>
                            )}
                            {isEvidence && (
                              <span className="mb-1 inline-block rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                Dẫn chứng đáp án
                              </span>
                            )}
                            <p className={`jp-reading-line text-slate-900 ${readingTextSize}`}>
                              <FuriganaText text={s.jp} />
                            </p>
                            {isTranslated && (
                              <p className="mt-1.5 border-l-2 border-indigo-300 pl-3 text-xs leading-relaxed text-indigo-900/90 sm:text-sm">
                                {s.vi}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {passage.sourceCitation && (
                <p className="text-right font-jp text-xs text-slate-500">
                  （{passage.sourceCitation}）
                </p>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Questions + Full Translation + Structure + Vocab */}
        <div className="lg:col-span-5">
          <div className="sticky top-20 space-y-4">
            {/* Tab Bar */}
            <div className="grid grid-cols-4 gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
              {(
                [
                  { id: 'questions', label: 'Câu hỏi', icon: BookOpenCheck },
                  { id: 'translation', label: 'Dịch Full', icon: Languages },
                  { id: 'structure', label: 'Cấu trúc', icon: Compass },
                  { id: 'vocab', label: 'Từ vựng', icon: Library },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRightTab(id)}
                  className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-semibold transition-all sm:text-xs ${
                    rightTab === id
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* TAB 1: QUESTIONS */}
            {rightTab === 'questions' && (
              <div className="space-y-4">
                {passage.questions.map((q) => {
                  const rec = state.answers[q.id];
                  const isRevealed = Boolean(rec);
                  const isCorrect = rec?.selectedKey === q.correctKey;

                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-bold text-white">
                          問い {q.number}
                        </span>
                        {isRevealed && (
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-bold ${
                              isCorrect ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="h-4 w-4" /> Chính xác!
                              </>
                            ) : (
                              <>
                                <XCircle className="h-4 w-4" /> Đáp án đúng: {q.correctKey}
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      <p className="jp-question-line text-sm font-bold text-slate-900 sm:text-base">
                        <FuriganaText text={q.promptJp} />
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{q.promptVi}</p>

                      <div className="mt-4 space-y-2.5">
                        {q.options.map((opt) => {
                          const isSelected = rec?.selectedKey === opt.key;
                          const isRightOpt = opt.key === q.correctKey;

                          let optStyle =
                            'border-slate-200 bg-white text-slate-800 hover:border-amber-300 hover:bg-amber-50/40';
                          if (isRevealed) {
                            if (isRightOpt) {
                              optStyle = 'border-emerald-400 bg-emerald-50/80 text-emerald-950';
                            } else if (isSelected) {
                              optStyle = 'border-rose-300 bg-rose-50/80 text-rose-950';
                            } else {
                              optStyle = 'border-slate-100 bg-slate-50/50 text-slate-500';
                            }
                          }

                          return (
                            <button
                              key={opt.key}
                              type="button"
                              onClick={() => {
                                recordAnswer(q.id, opt.key, opt.key === q.correctKey);
                                setHighlightEvidence(true);
                              }}
                              className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${optStyle}`}
                            >
                              <span
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                                  isRevealed && isRightOpt
                                    ? 'bg-emerald-600 text-white'
                                    : isRevealed && isSelected
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {opt.key}
                              </span>
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="jp-question-line text-sm leading-snug">
                                  <FuriganaText text={opt.text} />
                                </div>
                                {isRevealed && opt.meaningVi && (
                                  <p className="text-xs text-slate-600">→ {opt.meaningVi}</p>
                                )}
                                {isRevealed && (
                                  <p
                                    className={`text-xs ${
                                      isRightOpt
                                        ? 'font-semibold text-emerald-800'
                                        : 'text-slate-500'
                                    }`}
                                  >
                                    {opt.noteVi}
                                  </p>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {isRevealed && (
                        <div className="mt-4 space-y-3 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3.5 text-xs sm:text-sm">
                          <div className="flex items-start gap-2 text-slate-700">
                            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                            <p className="leading-relaxed">{q.explanationVi}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setHighlightEvidence((v) => !v)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                          >
                            <Highlighter className="h-3.5 w-3.5" />
                            {highlightEvidence
                              ? 'Đang bật highlight dẫn chứng bên trái'
                              : 'Highlight dẫn chứng trong bài đọc'}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 2: FULL TRANSLATION */}
            {rightTab === 'translation' && (
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Bản dịch đầy đủ ({passage.badge})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Dịch sát nghĩa, giữ nguyên cấu trúc lập luận của tác giả.
                  </p>
                </div>

                <div className="space-y-4 text-sm leading-relaxed text-slate-800">
                  {passage.paragraphs.map((para, idx) => (
                    <div key={para.id} className="rounded-xl bg-slate-50 p-3.5">
                      <span className="mb-1 block text-[11px] font-bold uppercase text-slate-400">
                        Đoạn {idx + 1}
                      </span>
                      <p>{para.sentences.map((s) => s.vi).join(' ')}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase text-indigo-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    Tóm tắt toàn bài (全体をまとめる)
                  </div>
                  <p className="jp-question-line text-sm text-slate-900">
                    <FuriganaText text={passage.summaryJp} />
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {passage.summaryVi}
                  </p>
                </div>
              </div>
            )}

            {/* TAB 3: STRUCTURE DIAGRAM */}
            {rightTab === 'structure' && (
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Sơ đồ phân tích bài đọc (全体をつかもう)
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Chủ đề:</span> {passage.themeVi}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {passage.keywordsJp.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-800"
                      >
                        <FuriganaText text={kw} />
                      </span>
                    ))}
                  </div>
                </div>

                {/* Flow nodes */}
                <div className="space-y-2.5">
                  {passage.structureNodes.map((node, i) => {
                    const cardClass =
                      node.accent === 'main'
                        ? 'border-emerald-300 bg-emerald-50/70'
                        : node.accent === 'contrast'
                          ? 'border-amber-300 bg-amber-50/70'
                          : 'border-slate-200 bg-slate-50/80';
                    return (
                      <div key={i} className={`rounded-xl border p-3.5 ${cardClass}`}>
                        <div className="text-xs font-bold text-slate-800">{node.label}</div>
                        <p className="jp-question-line mt-1 text-sm text-slate-900">
                          <FuriganaText text={node.contentJp} />
                        </p>
                        <p className="mt-1 text-xs text-slate-700">{node.contentVi}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Reading Strategy Tips */}
                <div className="rounded-xl border border-dashed border-amber-300 bg-amber-50/40 p-3.5">
                  <div className="mb-1.5 text-xs font-bold uppercase text-amber-800">
                    Mẹo đọc hiểu trong sách (ポイント)
                  </div>
                  <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700">
                    {passage.readingTipsVi.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB 4: VOCAB & GRAMMAR NOTES */}
            {rightTab === 'vocab' && (
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Từ vựng &amp; Ngữ pháp trọng tâm ({passage.vocabNotes.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Các cụm từ, quán ngữ và cấu trúc N2 dễ ra thi xuất hiện trong bài đọc này.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {passage.vocabNotes.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="font-jp text-sm font-bold text-slate-900">
                            {item.term}
                          </span>
                          {item.reading && (
                            <span className="font-jp text-xs text-indigo-600">
                              （{item.reading}）
                            </span>
                          )}
                        </div>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                            item.type === 'grammar'
                              ? 'bg-indigo-100 text-indigo-700'
                              : item.type === 'expression'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {item.type === 'grammar'
                            ? 'Ngữ pháp'
                            : item.type === 'expression'
                              ? 'Cách diễn đạt'
                              : 'Từ vựng'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-slate-800 sm:text-sm">
                        {item.meaningVi}
                      </p>
                      {item.noteVi && (
                        <p className="mt-1 text-xs text-slate-500">{item.noteVi}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
