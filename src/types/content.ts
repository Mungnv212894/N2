export type BookId =
  | 'mimi-goi'
  | 'shinkanzen-bunpou'
  | 'shinkanzen-dokkai'
  | 'kanji-master'
  | 'shinkanzen-choukai';

export type UnitKind = 'quiz' | 'reading' | 'kanji' | 'listening';

export interface OptionItem {
  /** Option key as printed in the book, e.g. 'a', 'b', 'c', 'd' or '1', '2', '3', '4' */
  key: string;
  /** Japanese text with optional {漢字|かんじ} and [[underline]] markup */
  text: string;
  /** Optional Vietnamese gloss / translation for this option */
  meaningVi?: string;
  /** Explanation of why this specific option is right or wrong */
  noteVi: string;
}

export interface QuizQuestion {
  id: string;
  /** Display number inside the section, e.g. 1, 2, 3 */
  number: number;
  /** Question prompt (supports {漢字|かんじ}, [[underline]], and (___) blank markers) */
  prompt: string;
  /** Optional headword for usage questions (e.g. Mimi Section IV: 人間, 外食...) */
  targetWord?: string;
  /** Vietnamese translation of the complete correct sentence */
  translationVi: string;
  options: OptionItem[];
  /** Matches one of options[].key */
  correctKey: string;
  /** Detailed Vietnamese explanation of grammar/vocabulary rule & nuance */
  explanationVi: string;
  /** Optional key point / takeaway tag */
  grammarPoint?: string;
}

export interface QuizSection {
  id: string;
  /** Section label as printed in the book, e.g. 'I', 'II', '1', '1~5' */
  code: string;
  /** Japanese instruction line (supports furigana markup) */
  instructionJp: string;
  /** Vietnamese translation of the instruction */
  instructionVi: string;
  /** Optional focus summary (e.g. grammar patterns covered in this section) */
  focusTag?: string;
  questions: QuizQuestion[];
}

export interface VocabExample {
  /** Example sentence with {漢字|かんじ} furigana markup */
  jp: string;
  /** Natural Vietnamese translation */
  vi: string;
}

export interface VocabEntry {
  /** Word number in Mimi Kara Oboeru N2 Goi (1..1160) */
  number: number;
  /** Word / Kanji display (e.g. '人生', 'ガ味方(ヲ)スル') */
  word: string;
  /** Hiragana reading */
  reading: string;
  /** Vietnamese meaning(s) */
  meaningVi: string;
  /** Book example sentences with Vietnamese translation */
  examples: VocabExample[];
  /** 連 Collocations / Cụm đi kèm */
  collocations?: string[];
  /** 合 Compound words / Từ ghép */
  compounds?: string[];
  /** 類 Synonyms / Từ đồng nghĩa */
  synonyms?: string[];
  /** 対 Antonyms / Từ trái nghĩa */
  antonyms?: string[];
  /** 関 Related words / Từ liên quan */
  related?: string[];
  /** 慣 Idioms / Quán ngữ */
  idioms?: string[];
}

export interface QuizUnit {
  id: string;
  bookId: 'mimi-goi' | 'shinkanzen-bunpou';
  kind: 'quiz';
  titleJp: string;
  titleVi: string;
  subtitle: string;
  sourcePages: string;
  /** Optional full Vietnamese vocabulary list (for Mimi Kara Oboeru N2 Goi) */
  vocabEntries?: VocabEntry[];
  sections: QuizSection[];
}

export interface ReadingSentence {
  /** Unique ID within the passage, e.g. 'p1-s1' (used for evidence highlighting) */
  id: string;
  /** Japanese text with full {漢字|かんじ} furigana markup */
  jp: string;
  /** Accurate, natural Vietnamese translation of this sentence */
  vi: string;
  /** Optional discourse role badge (e.g. 'Mở bài', 'Đối chiếu', 'Ý chính') */
  roleTag?: string;
}

export interface ReadingParagraph {
  id: string;
  sentences: ReadingSentence[];
}

export interface VocabGrammarNote {
  term: string;
  reading?: string;
  type: 'vocab' | 'grammar' | 'expression';
  meaningVi: string;
  noteVi?: string;
}

export interface StructureNode {
  label: string;
  contentJp: string;
  contentVi: string;
  accent?: 'neutral' | 'contrast' | 'main';
}

export interface ReadingQuestion {
  id: string;
  number: number;
  promptJp: string;
  promptVi: string;
  options: OptionItem[];
  correctKey: string;
  /** Sentence IDs in the passage that directly prove the correct answer */
  evidenceSentenceIds: string[];
  explanationVi: string;
}

export interface ReadingPassage {
  id: string;
  badge: string;
  titleVi: string;
  sourceCitation?: string;
  strategyTipJp?: string;
  strategyTipVi?: string;
  /** Keywords & theme prediction from Shin Kanzen Master */
  keywordsJp: string[];
  themeVi: string;
  paragraphs: ReadingParagraph[];
  /** Structural breakdown (対比 / paragraph flow) */
  structureNodes: StructureNode[];
  /** Summary of the whole passage */
  summaryJp: string;
  summaryVi: string;
  /** Key reading tips from the bottom box of Shin Kanzen Master */
  readingTipsVi: string[];
  vocabNotes: VocabGrammarNote[];
  questions: ReadingQuestion[];
}

export interface ReadingUnit {
  id: string;
  bookId: 'shinkanzen-dokkai';
  kind: 'reading';
  titleJp: string;
  titleVi: string;
  subtitle: string;
  sourcePages: string;
  introNoteJp: string;
  introNoteVi: string;
  passages: ReadingPassage[];
}

export interface KanjiCardItem {
  id: string;
  char: string;
  hanViet: string;
  onyomi?: string;
  kunyomi?: string;
  meaningVi: string;
  topicVi: string;
  examples: Array<{
    /** Japanese word/phrase with {漢字|かんじ} markup */
    word: string;
    meaningVi: string;
  }>;
  memoryTipVi?: string;
}

export interface ConfusableKanjiGroup {
  id: string;
  title: string;
  tipVi: string;
  items: Array<{
    char: string;
    hanViet: string;
    radicalDiff: string;
    keyword: string;
    meaningVi: string;
  }>;
}

export interface KanjiUnit {
  id: string;
  bookId: 'kanji-master';
  kind: 'kanji';
  titleJp: string;
  titleVi: string;
  subtitle: string;
  sourcePages: string;
  kanjiCards: KanjiCardItem[];
  confusableGroups: ConfusableKanjiGroup[];
  sections: QuizSection[];
}

export interface ScriptLine {
  id: string;
  /** Speaker role: M (Nam), F (Nữ), M1/M2, F1/F2, N (Người dẫn), Q (Câu hỏi) */
  speaker: 'M' | 'F' | 'M1' | 'M2' | 'F1' | 'F2' | 'N' | 'Q';
  /** Japanese text with full {漢字|かんじ} furigana markup */
  jp: string;
  /** Natural Vietnamese translation */
  vi: string;
  /** Highlight as key answer-proving line */
  isEvidence?: boolean;
  /** Highlight as distractor / "quay xe" trap line */
  isTrap?: boolean;
  /** Optional explicit timestamp in seconds; auto-synced via waveform pauses if omitted */
  startTime?: number;
  endTime?: number;
}

export interface SpokenNote {
  expression: string;
  fullForm?: string;
  meaningVi: string;
}

export interface ListeningTrackItem {
  id: string;
  badge: string;
  titleVi: string;
  /** Public URL to MP3 file, e.g. '/audio/choukai/cd1/Track01.mp3' */
  audioSrc: string;
  trackLabel: string;
  skillTipVi?: string;
  spokenNotes?: SpokenNote[];
  script: ScriptLine[];
  questions: QuizQuestion[];
}

export interface ListeningUnit {
  id: string;
  bookId: 'shinkanzen-choukai';
  kind: 'listening';
  titleJp: string;
  titleVi: string;
  subtitle: string;
  sourcePages: string;
  tracks: ListeningTrackItem[];
}

export type StudyUnit = QuizUnit | ReadingUnit | KanjiUnit | ListeningUnit;

export interface BookMeta {
  id: BookId;
  titleJp: string;
  titleVi: string;
  shortName: string;
  category: 'Từ vựng' | 'Ngữ pháp' | 'Đọc hiểu' | 'Kanji' | 'Nghe hiểu';
  descriptionVi: string;
  pdfFilename: string;
  accentColor: 'emerald' | 'indigo' | 'amber' | 'rose' | 'sky';
  units: StudyUnit[];
  /** Planned upcoming chapters from the PDF TOC so users can track digitization progress */
  upcomingUnits: Array<{
    title: string;
    sourcePages: string;
  }>;
}
