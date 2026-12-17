import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Languages,
  Lightbulb,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { BookMeta, ListeningUnit, ScriptLine } from '../../types/content';
import { useStudy } from '../../context/StudyContext';
import { FuriganaText } from '../common/FuriganaText';
import { QuestionCard } from '../quiz/QuestionCard';
import {
  computeProportionalSegments,
  computeWaveformSyncedSegments,
  formatTimeMmSs,
  type TimedSegment,
} from '../../utils/audioSync';

interface ChoukaiStudyViewProps {
  book: BookMeta;
  unit: ListeningUnit;
  onBack: () => void;
}

const SPEEDS = [0.75, 0.85, 1, 1.15, 1.25] as const;

const SPEAKER_META: Record<ScriptLine['speaker'], { label: string; style: string }> = {
  M: { label: '男 Nam', style: 'bg-sky-100 text-sky-800' },
  M1: { label: '男1 Nam 1', style: 'bg-sky-100 text-sky-800' },
  M2: { label: '男2 Nam 2', style: 'bg-cyan-100 text-cyan-800' },
  F: { label: '女 Nữ', style: 'bg-rose-100 text-rose-800' },
  F1: { label: '女1 Nữ 1', style: 'bg-rose-100 text-rose-800' },
  F2: { label: '女2 Nữ 2', style: 'bg-pink-100 text-pink-800' },
  N: { label: '説明 Dẫn', style: 'bg-slate-200 text-slate-700' },
  Q: { label: '質問 Hỏi', style: 'bg-amber-100 text-amber-800' },
};

export const ChoukaiStudyView: React.FC<ChoukaiStudyViewProps> = ({ book, unit, onBack }) => {
  const { state, settings, recordAnswer, clearUnitAnswers } = useStudy();
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const [showScript, setShowScript] = useState(false);
  const [showBilingual, setShowBilingual] = useState(true);
  const [expandedVi, setExpandedVi] = useState<Record<string, boolean>>({});

  // Audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [loopTrack, setLoopTrack] = useState(false);
  const [loopLineId, setLoopLineId] = useState<string | null>(null);
  const [segments, setSegments] = useState<TimedSegment[]>([]);

  const track = unit.tracks[activeTrackIdx];
  const resolvedAudioSrc = useMemo(() => {
    const base = import.meta.env.BASE_URL || './';
    const clean = track.audioSrc.replace(/^\/+/, '');
    return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
  }, [track.audioSrc]);

  // Reset player & sync waveform timestamps when switching tracks
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setLoopLineId(null);
    setShowScript(false);
    setExpandedVi({});
    setSegments([]);

    let cancelled = false;
    computeWaveformSyncedSegments(resolvedAudioSrc, track.script, 60).then((segs) => {
      if (!cancelled) setSegments(segs);
    });

    return () => {
      cancelled = true;
    };
  }, [track, resolvedAudioSrc]);

  // Fallback proportional segments if waveform sync hasn't finished yet
  const effectiveSegments = useMemo(() => {
    if (segments.length === track.script.length && segments.length > 0) return segments;
    return computeProportionalSegments(track.script, duration || 60);
  }, [segments, track.script, duration]);

  const segmentMap = useMemo(() => {
    const map = new Map<string, TimedSegment>();
    for (const seg of effectiveSegments) map.set(seg.id, seg);
    return map;
  }, [effectiveSegments]);

  const activeLineId = useMemo(() => {
    if (!isPlaying && currentTime === 0) return null;
    for (const seg of effectiveSegments) {
      if (currentTime >= seg.start - 0.15 && currentTime < seg.end) {
        return seg.id;
      }
    }
    return null;
  }, [effectiveSegments, currentTime, isPlaying]);

  // Apply playbackRate to <audio>
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, track.audioSrc]);

  // Keyboard shortcuts: Space (Play/Pause), Left/Right (-3s / +3s)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        skipSeconds(-3);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        skipSeconds(3);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const skipSeconds = (delta: number) => {
    const el = audioRef.current;
    if (!el) return;
    const next = Math.max(0, Math.min(el.duration || duration || 0, el.currentTime + delta));
    el.currentTime = next;
    setCurrentTime(next);
  };

  const jumpToLine = (lineId: string) => {
    const el = audioRef.current;
    const seg = segmentMap.get(lineId);
    if (!el || !seg) return;
    el.currentTime = seg.start;
    setCurrentTime(seg.start);
    el.play().catch(() => {});
  };

  const toggleLoopSingleLine = (lineId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (loopLineId === lineId) {
      setLoopLineId(null);
    } else {
      setLoopLineId(lineId);
      jumpToLine(lineId);
    }
  };

  const handleTimeUpdate = () => {
    const el = audioRef.current;
    if (!el) return;
    const t = el.currentTime;
    if (loopLineId) {
      const seg = segmentMap.get(loopLineId);
      if (seg && t >= seg.end) {
        el.currentTime = seg.start;
        setCurrentTime(seg.start);
        return;
      }
    }
    setCurrentTime(t);
  };

  const handleResetTrack = () => {
    clearUnitAnswers(track.questions.map((q) => q.id));
    setShowScript(false);
    setLoopLineId(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setCurrentTime(0);
    setIsPlaying(false);
  };

  const allTrackQuestionsAnswered = track.questions.every((q) => Boolean(state.answers[q.id]));
  const scriptSizeClass =
    settings.fontSize === 'large' ? 'text-base sm:text-lg' : 'text-sm sm:text-[15.5px]';

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-sky-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại {book.shortName}
      </button>

      {/* Unit Header */}
      <div className="mb-5 rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50/80 via-white to-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-700">
          <span className="inline-flex items-center gap-1">
            <Headphones className="h-3.5 w-3.5" />
            {book.shortName}
          </span>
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
        <p className="mt-0.5 text-xs text-slate-500">{unit.subtitle}</p>

        {/* Track Selector Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {unit.tracks.map((tr, idx) => {
            const isActive = idx === activeTrackIdx;
            const done = tr.questions.every((q) => Boolean(state.answers[q.id]));
            return (
              <button
                key={tr.id}
                type="button"
                onClick={() => setActiveTrackIdx(idx)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? 'border-sky-500 bg-sky-600 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/50'
                }`}
              >
                <span className="font-jp">{tr.badge}</span>
                <span className="hidden max-w-[180px] truncate md:inline">{tr.titleVi}</span>
                {done && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${isActive ? 'text-sky-100' : 'text-emerald-500'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sticky Audio Player Bar */}
      <div className="sticky top-16 z-20 mb-6 rounded-2xl border border-sky-200 bg-white/95 p-4 shadow-sm backdrop-blur-md">
        <audio
          ref={audioRef}
          src={resolvedAudioSrc}
          loop={loopTrack && !loopLineId}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onLoadedMetadata={(e) => {
            const el = e.currentTarget;
            setDuration(el.duration || 0);
            el.playbackRate = playbackRate;
          }}
          onTimeUpdate={handleTimeUpdate}
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Play controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => skipSeconds(-3)}
              title="Lùi 3 giây (Phím ←)"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-sky-50 hover:text-sky-700"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              title="Phát / Tạm dừng (Phím Space)"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs transition-colors hover:bg-sky-700"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
            </button>
            <button
              type="button"
              onClick={() => skipSeconds(3)}
              title="Tiến 3 giây (Phím →)"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-sky-50 hover:text-sky-700"
            >
              <SkipForward className="h-4 w-4" />
            </button>

            <div className="ml-1 min-w-0">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <Volume2 className="h-3.5 w-3.5 text-sky-600" />
                <span>{track.trackLabel}</span>
                {loopLineId && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                    Đang lặp 1 câu
                  </span>
                )}
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                {formatTimeMmSs(currentTime)} / {formatTimeMmSs(duration)} · Space: Phát/Dừng · ←/→: ±3s
              </div>
            </div>
          </div>

          {/* Speed & Loop controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold">
              {SPEEDS.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setPlaybackRate(sp)}
                  className={`rounded-md px-2 py-1 transition-colors ${
                    playbackRate === sp
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {sp}x
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setLoopLineId(null);
                setLoopTrack((v) => !v);
              }}
              title="Lặp lại toàn bộ bài nghe để Shadowing"
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                loopTrack && !loopLineId
                  ? 'border-sky-300 bg-sky-50 text-sky-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Repeat className="h-3.5 w-3.5" />
              Lặp bài
            </button>

            <button
              type="button"
              onClick={handleResetTrack}
              title="Làm lại bài nghe này từ đầu"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại
            </button>
          </div>
        </div>

        {/* Timeline Scrubber */}
        <div className="mt-3">
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.1}
            value={Math.min(currentTime, duration || 100)}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (audioRef.current) audioRef.current.currentTime = val;
              setCurrentTime(val);
            }}
            className="h-2 w-full cursor-pointer accent-sky-600"
          />
        </div>
      </div>

      {/* Main Split Grid: Questions + Synced Script */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT: Questions & Skill Tip */}
        <div className="space-y-4 lg:col-span-6">
          {track.skillTipVi && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-sky-100 bg-sky-50/60 p-4 text-xs leading-relaxed text-sky-950 sm:text-sm">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
              <div>
                <strong className="font-bold text-sky-900">Chiến thuật nghe: </strong>
                {track.skillTipVi}
              </div>
            </div>
          )}

          {track.questions.map((q) => {
            const rec = state.answers[q.id];
            return (
              <QuestionCard
                key={q.id}
                question={q}
                sectionCode={track.badge}
                selectedKey={rec?.selectedKey}
                isRevealed={Boolean(rec)}
                onSelect={(key) => recordAnswer(q.id, key, key === q.correctKey)}
              />
            );
          })}

          {allTrackQuestionsAnswered && !showScript && (
            <button
              type="button"
              onClick={() => setShowScript(true)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-sky-600 px-4 py-3 text-sm font-bold text-white shadow-xs hover:bg-sky-700"
            >
              <Eye className="h-4 w-4" />
              Mở Script đồng bộ &amp; Phân tích câu bẫy
            </button>
          )}
        </div>

        {/* RIGHT: Synced Interactive Script */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
            {/* Script Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Script đồng bộ với Audio (スクリプト)
                </h2>
                <p className="text-[11px] text-slate-500">
                  Bấm vào câu bất kỳ để nhảy đúng đoạn · Bấm nút lặp để Shadowing 1 câu
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                {showScript && (
                  <button
                    type="button"
                    onClick={() => setShowBilingual((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      showBilingual
                        ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Languages className="h-3.5 w-3.5" />
                    Dịch VN
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowScript((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                    showScript
                      ? 'border-sky-300 bg-sky-50 text-sky-700'
                      : 'border-slate-200 bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {showScript ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      Ẩn Script
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      Hiện Script
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Script Body */}
            {!showScript ? (
              <div className="p-8 text-center">
                <Headphones className="mx-auto mb-3 h-10 w-10 text-sky-400" />
                <h3 className="text-sm font-bold text-slate-800">
                  Script đang được ẩn để luyện nghe thực chiến
                </h3>
                <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-slate-500">
                  Hãy bấm <strong>Phát (Space)</strong>, nghe và chọn đáp án ở cột bên trái trước. Sau đó mở Script để nghe lại từng câu, xem câu bẫy và tập Shadowing!
                </p>
                <button
                  type="button"
                  onClick={() => setShowScript(true)}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Vẫn muốn mở Script ngay
                </button>
              </div>
            ) : (
              <div className="space-y-3 p-4 sm:p-5">
                {track.script.map((line) => {
                  const seg = segmentMap.get(line.id);
                  const isActive = activeLineId === line.id;
                  const isLoopingThis = loopLineId === line.id;
                  const speakerInfo = SPEAKER_META[line.speaker];
                  const showLineVi = showBilingual || Boolean(expandedVi[line.id]);

                  return (
                    <div
                      key={line.id}
                      onClick={() => jumpToLine(line.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          jumpToLine(line.id);
                        }
                      }}
                      className={`cursor-pointer rounded-xl border p-3 transition-all ${
                        isActive
                          ? 'border-sky-400 bg-sky-50/90 ring-2 ring-sky-200'
                          : line.isEvidence
                            ? 'border-emerald-200 bg-emerald-50/40 hover:border-emerald-300'
                            : line.isTrap
                              ? 'border-rose-200 bg-rose-50/30 hover:border-rose-300'
                              : 'border-slate-100 bg-slate-50/50 hover:border-sky-200 hover:bg-sky-50/30'
                      }`}
                    >
                      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${speakerInfo.style}`}
                          >
                            {speakerInfo.label}
                          </span>
                          {seg && (
                            <span className="font-mono text-[10px] text-slate-400">
                              {formatTimeMmSs(seg.start)}
                            </span>
                          )}
                          {line.isEvidence && (
                            <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                              Chốt đáp án
                            </span>
                          )}
                          {line.isTrap && (
                            <span className="rounded bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                              Câu bẫy
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          {!showBilingual && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setExpandedVi((prev) => ({ ...prev, [line.id]: !prev[line.id] }));
                              }}
                              className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600 hover:bg-indigo-50"
                            >
                              {showLineVi ? 'Ẩn dịch' : 'Dịch'}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={(e) => toggleLoopSingleLine(line.id, e)}
                            title={isLoopingThis ? 'Tắt lặp câu này' : 'Lặp riêng câu này để Shadowing'}
                            className={`rounded-md p-1 transition-colors ${
                              isLoopingThis
                                ? 'bg-amber-500 text-white'
                                : 'text-slate-400 hover:bg-slate-200 hover:text-slate-700'
                            }`}
                          >
                            <Repeat className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className={`jp-question-line text-slate-900 ${scriptSizeClass}`}>
                        <FuriganaText text={line.jp} />
                      </p>

                      {showLineVi && (
                        <p className="mt-1 border-l-2 border-sky-300 pl-2.5 text-xs leading-relaxed text-slate-600">
                          {line.vi}
                        </p>
                      )}
                    </div>
                  );
                })}

                {/* Spoken Expressions / Contractions */}
                {track.spokenNotes && track.spokenNotes.length > 0 && (
                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/50 p-3.5">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase text-amber-800">
                      <Sparkles className="h-3.5 w-3.5" />
                      Khẩu ngữ &amp; Âm rút gọn cần bắt tai
                    </div>
                    <ul className="space-y-1.5 text-xs">
                      {track.spokenNotes.map((n, i) => (
                        <li key={i} className="flex flex-wrap items-baseline gap-1.5 text-slate-700">
                          <span className="font-jp font-bold text-slate-900">{n.expression}</span>
                          {n.fullForm && (
                            <span className="font-jp text-slate-500">（＝{n.fullForm}）</span>
                          )}
                          <span>→ {n.meaningVi}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
