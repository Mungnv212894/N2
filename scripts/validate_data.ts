import { BOOKS } from '../src/data/books';

const errors: string[] = [];
const seenQuestionIds = new Set<string>();

function checkMarkup(text: string, context: string) {
  let braceDepth = 0;
  for (const ch of text) {
    if (ch === '{') braceDepth++;
    if (ch === '}') braceDepth--;
    if (braceDepth < 0) {
      errors.push(`[Markup] Unmatched '}' in ${context}: ${text.slice(0, 60)}`);
      return;
    }
  }
  if (braceDepth !== 0) {
    errors.push(`[Markup] Unclosed '{' in ${context}: ${text.slice(0, 60)}`);
  }
  const openUnder = (text.match(/\[\[/g) ?? []).length;
  const closeUnder = (text.match(/\]\]/g) ?? []).length;
  if (openUnder !== closeUnder) {
    errors.push(`[Markup] Unbalanced [[...]] in ${context}: ${text.slice(0, 60)}`);
  }
}

let totalQuestions = 0;
let totalPassages = 0;
let totalVocabEntries = 0;

for (const book of BOOKS) {
  for (const unit of book.units) {
    checkMarkup(unit.titleJp, `${unit.id}.titleJp`);

    if (unit.kind === 'quiz' || unit.kind === 'kanji') {
      if (unit.kind === 'quiz' && unit.vocabEntries) {
        for (const v of unit.vocabEntries) {
          totalVocabEntries++;
          for (const ex of v.examples) {
            checkMarkup(ex.jp, `${unit.id}.vocab#${v.number}.ex`);
          }
          for (const rel of [
            ...(v.collocations ?? []),
            ...(v.compounds ?? []),
            ...(v.synonyms ?? []),
            ...(v.antonyms ?? []),
            ...(v.related ?? []),
            ...(v.idioms ?? []),
          ]) {
            checkMarkup(rel, `${unit.id}.vocab#${v.number}.rel`);
          }
        }
      }
      for (const sec of unit.sections) {
        checkMarkup(sec.instructionJp, `${sec.id}.instructionJp`);
        for (const q of sec.questions) {
          totalQuestions++;
          if (seenQuestionIds.has(q.id)) {
            errors.push(`[ID] Duplicate question id: ${q.id}`);
          }
          seenQuestionIds.add(q.id);
          checkMarkup(q.prompt, `${q.id}.prompt`);
          if (q.targetWord) checkMarkup(q.targetWord, `${q.id}.targetWord`);

          const optKeys = new Set(q.options.map((o) => o.key));
          if (!optKeys.has(q.correctKey)) {
            errors.push(`[Answer] ${q.id}: correctKey '${q.correctKey}' not in options`);
          }
          for (const opt of q.options) {
            checkMarkup(opt.text, `${q.id}.opt.${opt.key}`);
          }
        }
      }
    } else if (unit.kind === 'listening') {
      for (const tr of unit.tracks) {
        for (const line of tr.script) {
          checkMarkup(line.jp, `${tr.id}.${line.id}`);
        }
        for (const q of tr.questions) {
          totalQuestions++;
          if (seenQuestionIds.has(q.id)) {
            errors.push(`[ID] Duplicate question id: ${q.id}`);
          }
          seenQuestionIds.add(q.id);
          checkMarkup(q.prompt, `${q.id}.prompt`);
          const optKeys = new Set(q.options.map((o) => o.key));
          if (!optKeys.has(q.correctKey)) {
            errors.push(`[Answer] ${q.id}: correctKey '${q.correctKey}' not in options`);
          }
          for (const opt of q.options) {
            checkMarkup(opt.text, `${q.id}.opt.${opt.key}`);
          }
        }
      }
    } else {
      for (const p of unit.passages) {
        totalPassages++;
        const sentenceIds = new Set<string>();
        for (const para of p.paragraphs) {
          for (const s of para.sentences) {
            if (sentenceIds.has(s.id)) {
              errors.push(`[ID] Duplicate sentence id ${s.id} in ${p.id}`);
            }
            sentenceIds.add(s.id);
            checkMarkup(s.jp, `${p.id}.${s.id}`);
          }
        }
        checkMarkup(p.summaryJp, `${p.id}.summaryJp`);
        for (const q of p.questions) {
          totalQuestions++;
          if (seenQuestionIds.has(q.id)) {
            errors.push(`[ID] Duplicate question id: ${q.id}`);
          }
          seenQuestionIds.add(q.id);
          checkMarkup(q.promptJp, `${q.id}.promptJp`);
          const optKeys = new Set(q.options.map((o) => o.key));
          if (!optKeys.has(q.correctKey)) {
            errors.push(`[Answer] ${q.id}: correctKey '${q.correctKey}' not in options`);
          }
          for (const sid of q.evidenceSentenceIds) {
            if (!sentenceIds.has(sid)) {
              errors.push(`[Evidence] ${q.id}: missing evidence sentence id '${sid}'`);
            }
          }
          for (const opt of q.options) {
            checkMarkup(opt.text, `${q.id}.opt.${opt.key}`);
          }
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error('❌ Data validation failed:');
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log(
  `✅ Data validation passed! (${BOOKS.length} books, ${totalQuestions} questions, ${totalPassages} reading passages, ${totalVocabEntries} Mimi vocab entries)`
);
