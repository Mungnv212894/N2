export type FuriganaToken =
  | { type: 'text'; value: string }
  | { type: 'ruby'; base: string; reading: string }
  | { type: 'blank' }
  | { type: 'underline'; children: FuriganaToken[] };

/**
 * Parses inline study markup into structured tokens:
 * - `{漢字|かんじ}` -> ruby annotation
 * - `[[...]]` -> underlined span (supports nested `{漢字|かんじ}` inside)
 * - `(___)` -> blank fill-in slot
 */
export function parseFuriganaMarkup(input: string): FuriganaToken[] {
  const tokens: FuriganaToken[] = [];
  let i = 0;

  while (i < input.length) {
    // 1. Underlined block: [[...]]
    if (input.startsWith('[[', i)) {
      const end = input.indexOf(']]', i + 2);
      if (end !== -1) {
        const inner = input.slice(i + 2, end);
        tokens.push({
          type: 'underline',
          children: parseFuriganaMarkup(inner),
        });
        i = end + 2;
        continue;
      }
    }

    // 2. Blank marker: (___)
    if (input.startsWith('(___)', i)) {
      tokens.push({ type: 'blank' });
      i += 5;
      continue;
    }

    // 3. Ruby block: {base|reading}
    if (input[i] === '{') {
      const end = input.indexOf('}', i + 1);
      if (end !== -1) {
        const content = input.slice(i + 1, end);
        const sep = content.indexOf('|');
        if (sep !== -1) {
          const base = content.slice(0, sep);
          const reading = content.slice(sep + 1);
          tokens.push({ type: 'ruby', base, reading });
          i = end + 1;
          continue;
        }
      }
    }

    // 4. Plain text until next special sequence
    let nextSpecial = input.length;
    const candidates = [
      input.indexOf('[[', i),
      input.indexOf('(___)', i),
      input.indexOf('{', i),
    ].filter((idx) => idx !== -1);

    if (candidates.length > 0) {
      nextSpecial = Math.min(...candidates);
    }

    if (nextSpecial === i) {
      // Unclosed special char — consume one char safely to avoid infinite loop
      tokens.push({ type: 'text', value: input[i] });
      i += 1;
    } else {
      tokens.push({ type: 'text', value: input.slice(i, nextSpecial) });
      i = nextSpecial;
    }
  }

  return tokens;
}

/** Strips furigana & markup to return plain Japanese text (useful for search/copy) */
export function stripFuriganaMarkup(input: string): string {
  return input
    .replace(/\{([^|{}]+)\|[^|{}]+\}/g, '$1')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\(___\)/g, '（　）');
}
