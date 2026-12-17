import type { OptionItem, QuizQuestion } from '../types/content';

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithSeed<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  const rand = mulberry32(hashString(seedStr));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Returns deterministically shuffled options for a question given a `seed`.
 * When `seed > 0`, guarantees the correct option lands at a different index
 * than it had at `seed - 1` (whenever options.length > 1).
 */
export function getShuffledOptions(
  question: QuizQuestion,
  seed: number
): { options: OptionItem[]; displayLabels: Record<string, string> } {
  const orig = question.options;
  const isNumeric = orig.every((o) => /^\d+$/.test(o.key));

  const buildLabels = (opts: OptionItem[]) => {
    const labels: Record<string, string> = {};
    opts.forEach((o, idx) => {
      labels[o.key] = isNumeric ? String(idx + 1) : String.fromCharCode(97 + idx);
    });
    return labels;
  };

  if (seed <= 0 || orig.length <= 1) {
    return { options: orig, displayLabels: buildLabels(orig) };
  }

  const prevOptions =
    seed === 1 ? orig : shuffleWithSeed(orig, `${question.id}:s${seed - 1}`);
  const prevCorrectIdx = prevOptions.findIndex((o) => o.key === question.correctKey);

  let shuffled = shuffleWithSeed(orig, `${question.id}:s${seed}`);
  let newCorrectIdx = shuffled.findIndex((o) => o.key === question.correctKey);

  // If the correct answer stayed in the exact same slot, deterministically rotate by 1
  if (newCorrectIdx === prevCorrectIdx && shuffled.length > 1) {
    const swapIdx = (newCorrectIdx + 1) % shuffled.length;
    [shuffled[newCorrectIdx], shuffled[swapIdx]] = [shuffled[swapIdx], shuffled[newCorrectIdx]];
  }

  return { options: shuffled, displayLabels: buildLabels(shuffled) };
}
