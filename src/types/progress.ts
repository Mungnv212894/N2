export interface QuestionAnswerRecord {
  selectedKey: string;
  isCorrect: boolean;
  updatedAt: number;
}

export interface SrsCardState {
  /** 0 = 1d, 1 = 3d, 2 = 7d, 3 = 14d, 4 = 30d */
  box: number;
  nextReviewAt: number;
  lastReviewedAt: number;
  lapses: number;
}

export interface StudySettings {
  showFurigana: boolean;
  fontSize: 'normal' | 'large';
  showBilingualReading: boolean;
}

export interface StudyProgressState {
  /** Map of questionId -> latest user answer */
  answers: Record<string, QuestionAnswerRecord>;
  /** Set of bookmarked question IDs stored as array */
  bookmarks: string[];
  /** Kanji characters marked as "Hay quên / Cần ôn lại" */
  hardKanji: string[];
  /** Mimi Goi vocabulary word numbers marked as "Từ hay quên" */
  hardVocab: number[];
  /** Spaced Repetition (SRS) schedule for missed or manually queued questions */
  srs: Record<string, SrsCardState>;
  settings: StudySettings;
}

export const DEFAULT_STUDY_STATE: StudyProgressState = {
  answers: {},
  bookmarks: [],
  hardKanji: [],
  hardVocab: [],
  srs: {},
  settings: {
    showFurigana: true,
    fontSize: 'normal',
    showBilingualReading: false,
  },
};
