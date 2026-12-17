import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { StudyProgressState, StudySettings } from '../types/progress';
import { loadStudyState, saveStudyState } from '../utils/storage';
import { createOrResetSrsCard, reviewSrsCard } from '../utils/srs';

interface StudyContextValue {
  state: StudyProgressState;
  settings: StudySettings;
  toggleFurigana: () => void;
  toggleFontSize: () => void;
  toggleBilingualReading: () => void;
  recordAnswer: (questionId: string, selectedKey: string, isCorrect: boolean) => void;
  clearUnitAnswers: (questionIds: string[]) => void;
  toggleBookmark: (questionId: string) => void;
  isBookmarked: (questionId: string) => boolean;
  toggleHardKanji: (kanjiId: string) => void;
  isHardKanji: (kanjiId: string) => boolean;
  toggleHardVocab: (wordNumber: number) => void;
  isHardVocab: (wordNumber: number) => boolean;
  submitSrsReview: (questionId: string, outcome: 'again' | 'good') => void;
  removeSrsItem: (questionId: string) => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => { ok: boolean; message: string };
}

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StudyProgressState>(() => loadStudyState());
  const hasHydratedFromServer = useRef(false);

  // Pull shared progress from local dev server (/api/progress) only in DEV mode
  useEffect(() => {
    if (!import.meta.env.DEV) {
      hasHydratedFromServer.current = true;
      return;
    }
    let cancelled = false;
    fetch('/api/progress', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((remote: Partial<StudyProgressState> | null) => {
        if (cancelled) return;
        hasHydratedFromServer.current = true;
        if (remote && typeof remote === 'object' && Object.keys(remote).length > 0) {
          setState((prev) => ({
            answers: { ...prev.answers, ...(remote.answers ?? {}) },
            bookmarks: Array.from(new Set([...prev.bookmarks, ...(remote.bookmarks ?? [])])),
            hardKanji: Array.from(new Set([...prev.hardKanji, ...(remote.hardKanji ?? [])])),
            hardVocab: Array.from(new Set([...prev.hardVocab, ...(remote.hardVocab ?? [])])),
            srs: { ...prev.srs, ...(remote.srs ?? {}) },
            settings: { ...prev.settings, ...(remote.settings ?? {}) },
          }));
        }
      })
      .catch(() => {
        hasHydratedFromServer.current = true;
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist to localStorage immediately & sync to PC dev server only in DEV mode
  useEffect(() => {
    saveStudyState(state);
    if (!import.meta.env.DEV || !hasHydratedFromServer.current) return;
    const timer = window.setTimeout(() => {
      fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state),
      }).catch(() => {
        // Ignore if running in static-only hosting
      });
    }, 400);
    return () => window.clearTimeout(timer);
  }, [state]);

  const value = useMemo<StudyContextValue>(
    () => ({
      state,
      settings: state.settings,
      toggleFurigana: () =>
        setState((prev) => ({
          ...prev,
          settings: { ...prev.settings, showFurigana: !prev.settings.showFurigana },
        })),
      toggleFontSize: () =>
        setState((prev) => ({
          ...prev,
          settings: {
            ...prev.settings,
            fontSize: prev.settings.fontSize === 'normal' ? 'large' : 'normal',
          },
        })),
      toggleBilingualReading: () =>
        setState((prev) => ({
          ...prev,
          settings: {
            ...prev.settings,
            showBilingualReading: !prev.settings.showBilingualReading,
          },
        })),
      recordAnswer: (questionId, selectedKey, isCorrect) =>
        setState((prev) => {
          const now = Date.now();
          const nextSrs = { ...prev.srs };
          if (!isCorrect) {
            // Automatically enroll or reset missed questions into SRS queue
            nextSrs[questionId] = createOrResetSrsCard(prev.srs[questionId], now);
          } else if (prev.srs[questionId]) {
            // If already tracked in SRS and answered right, advance schedule
            nextSrs[questionId] = reviewSrsCard(prev.srs[questionId], 'good', now);
          }
          return {
            ...prev,
            answers: {
              ...prev.answers,
              [questionId]: { selectedKey, isCorrect, updatedAt: now },
            },
            srs: nextSrs,
          };
        }),
      clearUnitAnswers: (questionIds) =>
        setState((prev) => {
          const nextAnswers = { ...prev.answers };
          for (const id of questionIds) {
            delete nextAnswers[id];
          }
          return { ...prev, answers: nextAnswers };
        }),
      toggleBookmark: (questionId) =>
        setState((prev) => {
          const exists = prev.bookmarks.includes(questionId);
          return {
            ...prev,
            bookmarks: exists
              ? prev.bookmarks.filter((id) => id !== questionId)
              : [...prev.bookmarks, questionId],
          };
        }),
      isBookmarked: (questionId) => state.bookmarks.includes(questionId),
      toggleHardKanji: (kanjiId) =>
        setState((prev) => {
          const exists = prev.hardKanji.includes(kanjiId);
          return {
            ...prev,
            hardKanji: exists
              ? prev.hardKanji.filter((id) => id !== kanjiId)
              : [...prev.hardKanji, kanjiId],
          };
        }),
      isHardKanji: (kanjiId) => state.hardKanji.includes(kanjiId),
      toggleHardVocab: (wordNumber) =>
        setState((prev) => {
          const exists = prev.hardVocab.includes(wordNumber);
          return {
            ...prev,
            hardVocab: exists
              ? prev.hardVocab.filter((n) => n !== wordNumber)
              : [...prev.hardVocab, wordNumber],
          };
        }),
      isHardVocab: (wordNumber) => state.hardVocab.includes(wordNumber),
      submitSrsReview: (questionId, outcome) =>
        setState((prev) => ({
          ...prev,
          srs: {
            ...prev.srs,
            [questionId]: reviewSrsCard(prev.srs[questionId], outcome, Date.now()),
          },
        })),
      removeSrsItem: (questionId) =>
        setState((prev) => {
          const nextSrs = { ...prev.srs };
          delete nextSrs[questionId];
          return { ...prev, srs: nextSrs };
        }),
      exportProgressJson: () =>
        JSON.stringify(
          {
            version: 1,
            exportedAt: new Date().toISOString(),
            data: state,
          },
          null,
          2
        ),
      importProgressJson: (raw: string) => {
        try {
          const parsed = JSON.parse(raw) as { data?: Partial<StudyProgressState> } & Partial<StudyProgressState>;
          const src = parsed.data ?? parsed;
          if (!src || typeof src !== 'object') {
            return { ok: false, message: 'File sao lưu không hợp lệ.' };
          }
          setState((prev) => ({
            answers: { ...prev.answers, ...(src.answers ?? {}) },
            bookmarks: Array.from(new Set([...prev.bookmarks, ...(src.bookmarks ?? [])])),
            hardKanji: Array.from(new Set([...prev.hardKanji, ...(src.hardKanji ?? [])])),
            hardVocab: Array.from(new Set([...prev.hardVocab, ...(src.hardVocab ?? [])])),
            srs: { ...prev.srs, ...(src.srs ?? {}) },
            settings: { ...prev.settings, ...(src.settings ?? {}) },
          }));
          return { ok: true, message: 'Đã nhập & gộp tiến độ học thành công!' };
        } catch {
          return { ok: false, message: 'Không đọc được file JSON sao lưu.' };
        }
      },
    }),
    [state]
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
};

export function useStudy(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
