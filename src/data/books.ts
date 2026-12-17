import type { BookMeta, QuizQuestion, ReadingQuestion } from '../types/content';
import { mimiGoiUnit01 } from './mimi-goi/unit-01';
import { mimiGoiUnit02 } from './mimi-goi/unit-02';
import { mimiGoiUnit03 } from './mimi-goi/unit-03';
import { mimiGoiUnit04 } from './mimi-goi/unit-04';
import { mimiGoiMatome01 } from './mimi-goi/matome-01';
import { mimiGoiUnit05 } from './mimi-goi/unit-05';
import { mimiGoiUnit06 } from './mimi-goi/unit-06';
import { mimiGoiUnit07 } from './mimi-goi/unit-07';
import { mimiGoiUnit08 } from './mimi-goi/unit-08';
import { mimiGoiUnit09 } from './mimi-goi/unit-09';
import { mimiGoiUnit10 } from './mimi-goi/unit-10';
import { mimiGoiUnit11 } from './mimi-goi/unit-11';
import { mimiGoiUnit12 } from './mimi-goi/unit-12';
import { mimiGoiUnit13 } from './mimi-goi/unit-13';
import { shinkanzenBunpouLesson01 } from './shinkanzen-bunpou/lesson-01';
import { shinkanzenBunpouLesson02 } from './shinkanzen-bunpou/lesson-02';
import { shinkanzenBunpouLesson03 } from './shinkanzen-bunpou/lesson-03';
import { shinkanzenBunpouLesson04 } from './shinkanzen-bunpou/lesson-04';
import { shinkanzenBunpouLesson05 } from './shinkanzen-bunpou/lesson-05';
import { shinkanzenBunpouLesson06 } from './shinkanzen-bunpou/lesson-06';
import { shinkanzenBunpouLesson07 } from './shinkanzen-bunpou/lesson-07';
import { shinkanzenBunpouLesson08 } from './shinkanzen-bunpou/lesson-08';
import { shinkanzenBunpouLesson09 } from './shinkanzen-bunpou/lesson-09';
import { shinkanzenBunpouLesson10 } from './shinkanzen-bunpou/lesson-10';
import { shinkanzenBunpouLesson11 } from './shinkanzen-bunpou/lesson-11';
import { shinkanzenBunpouLesson12 } from './shinkanzen-bunpou/lesson-12';
import { shinkanzenBunpouLesson13 } from './shinkanzen-bunpou/lesson-13';
import { shinkanzenBunpouLesson14 } from './shinkanzen-bunpou/lesson-14';
import { shinkanzenBunpouLesson15 } from './shinkanzen-bunpou/lesson-15';
import { shinkanzenBunpouLesson16 } from './shinkanzen-bunpou/lesson-16';
import { shinkanzenBunpouLesson17 } from './shinkanzen-bunpou/lesson-17';
import { shinkanzenBunpouLesson18 } from './shinkanzen-bunpou/lesson-18';
import { shinkanzenBunpouLesson19 } from './shinkanzen-bunpou/lesson-19';
import { shinkanzenBunpouLesson20 } from './shinkanzen-bunpou/lesson-20';
import { shinkanzenBunpouLesson21 } from './shinkanzen-bunpou/lesson-21';
import { shinkanzenBunpouLesson22 } from './shinkanzen-bunpou/lesson-22';
import { shinkanzenBunpouLesson23 } from './shinkanzen-bunpou/lesson-23';
import { shinkanzenBunpouLesson24 } from './shinkanzen-bunpou/lesson-24';
import { shinkanzenBunpouLesson25 } from './shinkanzen-bunpou/lesson-25';
import { shinkanzenBunpouLesson26 } from './shinkanzen-bunpou/lesson-26';
import { shinkanzenBunpouReview0105 } from './shinkanzen-bunpou/review-01-05';
import { shinkanzenBunpouReview0110 } from './shinkanzen-bunpou/review-01-10';
import { shinkanzenBunpouReview0115 } from './shinkanzen-bunpou/review-01-15';
import { shinkanzenBunpouReview0120 } from './shinkanzen-bunpou/review-01-20';
import { shinkanzenBunpouReview0126 } from './shinkanzen-bunpou/review-01-26';
import { shinkanzenBunpouPart02Star } from './shinkanzen-bunpou/part-02-star';
import { shinkanzenBunpouMock01 } from './shinkanzen-bunpou/mock-test-01';
import { shinkanzenBunpouMock02 } from './shinkanzen-bunpou/mock-test-02';
import { shinkanzenBunpouPart03L0106 } from './shinkanzen-bunpou/part-03-l01-06';
import { shinkanzenBunpouPart03L0712 } from './shinkanzen-bunpou/part-03-l07-12';
import { shinkanzenDokkaiPart01Contrast } from './shinkanzen-dokkai/part-01-contrast';
import { shinkanzenDokkaiPart01Paraphrase } from './shinkanzen-dokkai/part-01-paraphrase';
import { shinkanzenDokkaiPart01Metaphor } from './shinkanzen-dokkai/part-01-metaphor';
import { shinkanzenDokkaiPart01QuestionPose } from './shinkanzen-dokkai/part-01-question-pose';
import { shinkanzenDokkaiPart01Opinion } from './shinkanzen-dokkai/part-01-opinion';
import { shinkanzenDokkaiPart01Demonstratives } from './shinkanzen-dokkai/part-01-demonstratives';
import { shinkanzenDokkaiPart01WhoWhat } from './shinkanzen-dokkai/part-01-who-what';
import { shinkanzenDokkaiPart01Underlined } from './shinkanzen-dokkai/part-01-underlined';
import { shinkanzenDokkaiPart01Reason } from './shinkanzen-dokkai/part-01-reason';
import { shinkanzenDokkaiPart01Example } from './shinkanzen-dokkai/part-01-example';
import { shinkanzenDokkaiPart02Overview } from './shinkanzen-dokkai/part-02-overview';
import { shinkanzenDokkaiPart02Search } from './shinkanzen-dokkai/part-02-search';
import { shinkanzenDokkaiPart03Content } from './shinkanzen-dokkai/part-03-content';
import { shinkanzenDokkaiPart03Claim } from './shinkanzen-dokkai/part-03-claim';
import { shinkanzenDokkaiPart03Integration } from './shinkanzen-dokkai/part-03-integration';
import { shinkanzenDokkaiPart03InfoSearch } from './shinkanzen-dokkai/part-03-info-search';
import { shinkanzenDokkaiPart03Mock } from './shinkanzen-dokkai/part-03-mock';
import { kanjiMasterCh01 } from './kanji-master/ch-01';
import { kanjiMasterCh02 } from './kanji-master/ch-02';
import { kanjiMasterCh03 } from './kanji-master/ch-03';
import { kanjiMasterCh04 } from './kanji-master/ch-04';
import { kanjiMasterCh05 } from './kanji-master/ch-05';
import { kanjiMasterCh06 } from './kanji-master/ch-06';
import { kanjiMasterCh07 } from './kanji-master/ch-07';
import { kanjiMasterCh08 } from './kanji-master/ch-08';
import { kanjiMasterCh09 } from './kanji-master/ch-09';
import { kanjiMasterCh10 } from './kanji-master/ch-10';
import { kanjiMasterCh11 } from './kanji-master/ch-11';
import { kanjiMasterCh12 } from './kanji-master/ch-12';
import { kanjiMasterCh13 } from './kanji-master/ch-13';
import { kanjiMasterCh14 } from './kanji-master/ch-14';
import { kanjiMasterCh15 } from './kanji-master/ch-15';
import { kanjiMasterCh16 } from './kanji-master/ch-16';
import { kanjiMasterCh17 } from './kanji-master/ch-17';
import { kanjiMasterCh18 } from './kanji-master/ch-18';
import { shinkanzenChoukaiUnit01Intro } from './shinkanzen-choukai/unit-01-intro';
import { shinkanzenChoukaiUnit02Instant } from './shinkanzen-choukai/unit-02-instant';
import { shinkanzenChoukaiUnit03Task } from './shinkanzen-choukai/unit-03-task';
import { shinkanzenChoukaiUnit04Point } from './shinkanzen-choukai/unit-04-point';
import { shinkanzenChoukaiUnit05Summary } from './shinkanzen-choukai/unit-05-summary';
import { shinkanzenChoukaiUnit06Integration } from './shinkanzen-choukai/unit-06-integration';
import { shinkanzenChoukaiUnit07Mock } from './shinkanzen-choukai/unit-07-mock';

export const BOOKS: BookMeta[] = [
  {
    id: 'mimi-goi',
    titleJp: '{耳|みみ}から{覚|おぼ}える {日本語能力試験|にほんごのうりょくしけん} {語彙|ごい}トレーニング N2',
    titleVi: 'Mimi Kara Oboeru N2 — Từ vựng (Goi)',
    shortName: 'Mimi N2 Goi',
    category: 'Từ vựng',
    descriptionVi:
      'Tách riêng toàn bộ phần bài tập (練習問題) trong sách theo từng Unit, kèm Furigana bật/tắt và giải thích chi tiết từng phương án đúng/sai.',
    pdfFilename: '[Riki.edu.vn]_Mimi_Kara_Oboeru_N2-Goi.pdf',
    accentColor: 'emerald',
    units: [
      mimiGoiUnit01,
      mimiGoiUnit02,
      mimiGoiUnit03,
      mimiGoiUnit04,
      mimiGoiMatome01,
      mimiGoiUnit05,
      mimiGoiUnit06,
      mimiGoiUnit07,
      mimiGoiUnit08,
      mimiGoiUnit09,
      mimiGoiUnit10,
      mimiGoiUnit11,
      mimiGoiUnit12,
      mimiGoiUnit13,
    ],
    upcomingUnits: [],
  },
  {
    id: 'shinkanzen-bunpou',
    titleJp: '{新完全|しんかんぜん}マスター {文法|ぶんぽう} {日本語能力試験|にほんごのうりょくしけん} N2',
    titleVi: 'Shin Kanzen Master N2 — Ngữ pháp (Bunpou)',
    shortName: 'Shin Kanzen Bunpou',
    category: 'Ngữ pháp',
    descriptionVi:
      'Tách riêng toàn bộ bài tập thực hành (練習 & 問題) theo từng bài học, giải thích sâu sắc thái ngữ pháp và phân biệt các mẫu câu dễ nhầm.',
    pdfFilename: '[Riki.edu.vn]_Shin_Kanzen_Masuta_N2-Bunpou.pdf',
    accentColor: 'indigo',
    units: [
      shinkanzenBunpouLesson01,
      shinkanzenBunpouLesson02,
      shinkanzenBunpouLesson03,
      shinkanzenBunpouLesson04,
      shinkanzenBunpouLesson05,
      shinkanzenBunpouReview0105,
      shinkanzenBunpouLesson06,
      shinkanzenBunpouLesson07,
      shinkanzenBunpouLesson08,
      shinkanzenBunpouLesson09,
      shinkanzenBunpouLesson10,
      shinkanzenBunpouReview0110,
      shinkanzenBunpouLesson11,
      shinkanzenBunpouLesson12,
      shinkanzenBunpouLesson13,
      shinkanzenBunpouLesson14,
      shinkanzenBunpouLesson15,
      shinkanzenBunpouReview0115,
      shinkanzenBunpouLesson16,
      shinkanzenBunpouLesson17,
      shinkanzenBunpouLesson18,
      shinkanzenBunpouLesson19,
      shinkanzenBunpouLesson20,
      shinkanzenBunpouReview0120,
      shinkanzenBunpouLesson21,
      shinkanzenBunpouLesson22,
      shinkanzenBunpouLesson23,
      shinkanzenBunpouLesson24,
      shinkanzenBunpouLesson25,
      shinkanzenBunpouLesson26,
      shinkanzenBunpouReview0126,
      shinkanzenBunpouPart02Star,
      shinkanzenBunpouMock01,
      shinkanzenBunpouMock02,
      shinkanzenBunpouPart03L0106,
      shinkanzenBunpouPart03L0712,
    ],
    upcomingUnits: [],
  },
  {
    id: 'shinkanzen-dokkai',
    titleJp: '{新完全|しんかんぜん}マスター {読解|どっかい} {日本語能力試験|にほんごのうりょくしけん} N2',
    titleVi: 'Shin Kanzen Master N2 — Đọc hiểu (Dokkai)',
    shortName: 'Shin Kanzen Dokkai',
    category: 'Đọc hiểu',
    descriptionVi:
      'Chế độ ôn Đọc hiểu chuyên sâu: dịch full song ngữ từng câu, highlight dẫn chứng trực tiếp trong bài, sơ đồ cấu trúc đoạn văn và bảng chú giải từ vựng — ngữ pháp.',
    pdfFilename: '[Riki.edu.vn]_Shin_Kanzen_Masuta_N2-Dokkai.pdf',
    accentColor: 'amber',
    units: [
      shinkanzenDokkaiPart01Contrast,
      shinkanzenDokkaiPart01Paraphrase,
      shinkanzenDokkaiPart01Metaphor,
      shinkanzenDokkaiPart01QuestionPose,
      shinkanzenDokkaiPart01Opinion,
      shinkanzenDokkaiPart01Demonstratives,
      shinkanzenDokkaiPart01WhoWhat,
      shinkanzenDokkaiPart01Underlined,
      shinkanzenDokkaiPart01Reason,
      shinkanzenDokkaiPart01Example,
      shinkanzenDokkaiPart02Overview,
      shinkanzenDokkaiPart02Search,
      shinkanzenDokkaiPart03Content,
      shinkanzenDokkaiPart03Claim,
      shinkanzenDokkaiPart03Integration,
      shinkanzenDokkaiPart03InfoSearch,
      shinkanzenDokkaiPart03Mock,
    ],
    upcomingUnits: [],
  },
  {
    id: 'kanji-master',
    titleJp: '{漢字|かんじ}マスター N2 — Kanji for high-intermediate level',
    titleVi: 'Kanji Master N2 — Hán tự & Chữ dễ nhầm',
    shortName: 'Kanji Master N2',
    category: 'Kanji',
    descriptionVi:
      'Học Kanji chống chán theo chủ đề: Flashcard Âm Hán Việt + Từ ghép thực tế, mục so sánh Kanji giống nhau hay nhầm và bài tập ôn tập chống lộ đáp án.',
    pdfFilename: '39. Kanji Master N2.pdf',
    accentColor: 'rose',
    units: [
      kanjiMasterCh01,
      kanjiMasterCh02,
      kanjiMasterCh03,
      kanjiMasterCh04,
      kanjiMasterCh05,
      kanjiMasterCh06,
      kanjiMasterCh07,
      kanjiMasterCh08,
      kanjiMasterCh09,
      kanjiMasterCh10,
      kanjiMasterCh11,
      kanjiMasterCh12,
      kanjiMasterCh13,
      kanjiMasterCh14,
      kanjiMasterCh15,
      kanjiMasterCh16,
      kanjiMasterCh17,
      kanjiMasterCh18,
    ],
    upcomingUnits: [],
  },
  {
    id: 'shinkanzen-choukai',
    titleJp: '{新完全|しんかんぜん}マスター {聴解|ちょうかい} {日本語能力試験|にほんごのうりょくしけん} N2',
    titleVi: 'Shin Kanzen Master N2 — Nghe hiểu (Choukai)',
    shortName: 'Shin Kanzen Choukai',
    category: 'Nghe hiểu',
    descriptionVi:
      'Phòng luyện nghe đồng bộ Script theo sóng âm: ẩn Script khi nghe, bấm từng câu thoại để nhảy đúng đoạn, lặp 1 câu để Shadowing, chỉnh tốc độ 0.75x–1.25x & highlight câu bẫy.',
    pdfFilename: '[Riki.edu.vn]_Shin_Kanzen_Masuta_N2-Choukai.pdf',
    accentColor: 'sky',
    units: [
      shinkanzenChoukaiUnit01Intro,
      shinkanzenChoukaiUnit02Instant,
      shinkanzenChoukaiUnit03Task,
      shinkanzenChoukaiUnit04Point,
      shinkanzenChoukaiUnit05Summary,
      shinkanzenChoukaiUnit06Integration,
      shinkanzenChoukaiUnit07Mock,
    ],
    upcomingUnits: [],
  },
];

export interface IndexedQuestion {
  id: string;
  bookId: BookMeta['id'];
  bookShortName: string;
  unitId: string;
  unitTitleVi: string;
  sectionLabel: string;
  questionNumber: number;
  sourcePages: string;
  promptJp: string;
  translationVi?: string;
  grammarPoint?: string;
  correctKey: string;
  options: (QuizQuestion | ReadingQuestion)['options'];
  explanationVi: string;
}

/** Flattens all questions across all books for stats, SRS, and Wrong-Answer Bank */
export function getAllIndexedQuestions(): IndexedQuestion[] {
  const result: IndexedQuestion[] = [];
  for (const book of BOOKS) {
    for (const unit of book.units) {
      if (unit.kind === 'quiz' || unit.kind === 'kanji') {
        for (const section of unit.sections) {
          const sectionLabel = section.focusTag
            ? `Phần ${section.code} · ${section.focusTag}`
            : `Phần ${section.code}`;
          for (const q of section.questions) {
            result.push({
              id: q.id,
              bookId: book.id,
              bookShortName: book.shortName,
              unitId: unit.id,
              unitTitleVi: unit.titleVi,
              sectionLabel,
              questionNumber: q.number,
              sourcePages: unit.sourcePages,
              promptJp: q.prompt,
              translationVi: q.translationVi,
              grammarPoint: q.grammarPoint,
              correctKey: q.correctKey,
              options: q.options,
              explanationVi: q.explanationVi,
            });
          }
        }
      } else if (unit.kind === 'listening') {
        for (const tr of unit.tracks) {
          for (const q of tr.questions) {
            result.push({
              id: q.id,
              bookId: book.id,
              bookShortName: book.shortName,
              unitId: unit.id,
              unitTitleVi: unit.titleVi,
              sectionLabel: `${tr.badge} · ${tr.trackLabel}`,
              questionNumber: q.number,
              sourcePages: unit.sourcePages,
              promptJp: q.prompt,
              translationVi: q.translationVi,
              grammarPoint: q.grammarPoint,
              correctKey: q.correctKey,
              options: q.options,
              explanationVi: q.explanationVi,
            });
          }
        }
      } else {
        for (const passage of unit.passages) {
          for (const q of passage.questions) {
            result.push({
              id: q.id,
              bookId: book.id,
              bookShortName: book.shortName,
              unitId: unit.id,
              unitTitleVi: unit.titleVi,
              sectionLabel: `${passage.badge} · ${passage.titleVi}`,
              questionNumber: q.number,
              sourcePages: unit.sourcePages,
              promptJp: q.promptJp,
              translationVi: q.promptVi,
              correctKey: q.correctKey,
              options: q.options,
              explanationVi: q.explanationVi,
            });
          }
        }
      }
    }
  }
  return result;
}

export function getBookQuestionIds(book: BookMeta): string[] {
  const ids: string[] = [];
  for (const unit of book.units) {
    if (unit.kind === 'quiz' || unit.kind === 'kanji') {
      unit.sections.forEach((s) => s.questions.forEach((q) => ids.push(q.id)));
    } else if (unit.kind === 'listening') {
      unit.tracks.forEach((t) => t.questions.forEach((q) => ids.push(q.id)));
    } else {
      unit.passages.forEach((p) => p.questions.forEach((q) => ids.push(q.id)));
    }
  }
  return ids;
}
