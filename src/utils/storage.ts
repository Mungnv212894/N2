import { DEFAULT_STUDY_STATE, type StudyProgressState } from '../types/progress';

const STORAGE_KEY = 'jlpt_n2_studio_state_v1';

export function loadStudyState(): StudyProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STUDY_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    return {
      answers: parsed.answers ?? {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      hardKanji: Array.isArray(parsed.hardKanji) ? parsed.hardKanji : [],
      hardVocab: Array.isArray(parsed.hardVocab) ? parsed.hardVocab : [],
      srs: parsed.srs ?? {},
      settings: {
        ...DEFAULT_STUDY_STATE.settings,
        ...(parsed.settings ?? {}),
      },
    };
  } catch {
    return DEFAULT_STUDY_STATE;
  }
}

export function saveStudyState(state: StudyProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota/storage errors in restricted environments
  }
}
