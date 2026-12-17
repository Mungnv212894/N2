import type { ScriptLine } from '../types/content';
import { stripFuriganaMarkup } from './furigana';

export interface TimedSegment {
  id: string;
  start: number;
  end: number;
}

/**
 * Estimates spoken character weight for a Japanese line so proportional alignment
 * reflects natural reading time (kana/kanji length + punctuation pauses).
 */
function lineWeight(line: ScriptLine): number {
  const plain = stripFuriganaMarkup(line.jp);
  const punctuationBonus = (plain.match(/[。、？！…]/g) ?? []).length * 2.5;
  const speakerChangeBonus = 4;
  return Math.max(6, plain.length + punctuationBonus + speakerChangeBonus);
}

/**
 * Computes baseline proportional timestamps for script lines given total audio duration.
 * Uses explicit `startTime`/`endTime` whenever provided on a line.
 */
export function computeProportionalSegments(
  lines: ScriptLine[],
  duration: number
): TimedSegment[] {
  if (lines.length === 0 || !Number.isFinite(duration) || duration <= 0) return [];

  // Check if all lines already have explicit timestamps
  if (lines.every((l) => typeof l.startTime === 'number' && typeof l.endTime === 'number')) {
    return lines.map((l) => ({
      id: l.id,
      start: l.startTime!,
      end: l.endTime!,
    }));
  }

  const leadIn = Math.min(1.2, duration * 0.04);
  const leadOut = Math.min(1.0, duration * 0.03);
  const usable = Math.max(1, duration - leadIn - leadOut);

  const weights = lines.map(lineWeight);
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  let cursor = leadIn;
  return lines.map((line, i) => {
    const segLen = (weights[i] / totalWeight) * usable;
    const start = line.startTime ?? cursor;
    const end = line.endTime ?? Math.min(duration, cursor + segLen);
    cursor += segLen;
    return { id: line.id, start, end };
  });
}

/**
 * Analyzes an MP3 via native browser Web Audio API to locate real speech start/end
 * and silence gaps, then snaps each script line's boundary to the nearest natural pause.
 */
export async function computeWaveformSyncedSegments(
  audioSrc: string,
  lines: ScriptLine[],
  fallbackDuration: number
): Promise<TimedSegment[]> {
  if (lines.length === 0) return [];
  if (lines.every((l) => typeof l.startTime === 'number' && typeof l.endTime === 'number')) {
    return lines.map((l) => ({ id: l.id, start: l.startTime!, end: l.endTime! }));
  }

  try {
    const res = await fetch(audioSrc);
    if (!res.ok) return computeProportionalSegments(lines, fallbackDuration);
    const arrayBuf = await res.arrayBuffer();

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return computeProportionalSegments(lines, fallbackDuration);

    const ctx = new AudioCtx();
    const audioBuf = await ctx.decodeAudioData(arrayBuf);
    const data = audioBuf.getChannelData(0);
    const sampleRate = audioBuf.sampleRate;
    const duration = audioBuf.duration;
    await ctx.close();

    // Compute RMS energy in 50ms windows
    const winSec = 0.05;
    const winSamples = Math.max(1, Math.floor(sampleRate * winSec));
    const numWins = Math.floor(data.length / winSamples);
    const rms: number[] = new Array(numWins);
    let maxRms = 0;

    for (let w = 0; w < numWins; w++) {
      let sum = 0;
      const offset = w * winSamples;
      for (let j = 0; j < winSamples; j++) {
        const v = data[offset + j];
        sum += v * v;
      }
      const val = Math.sqrt(sum / winSamples);
      rms[w] = val;
      if (val > maxRms) maxRms = val;
    }

    const silenceThresh = Math.max(0.008, maxRms * 0.06);

    // Find true speech start & end
    let firstSpeechWin = 0;
    while (firstSpeechWin < numWins && rms[firstSpeechWin] < silenceThresh) firstSpeechWin++;
    let lastSpeechWin = numWins - 1;
    while (lastSpeechWin > firstSpeechWin && rms[lastSpeechWin] < silenceThresh) lastSpeechWin--;

    const speechStart = Math.max(0, firstSpeechWin * winSec - 0.15);
    const speechEnd = Math.min(duration, (lastSpeechWin + 1) * winSec + 0.2);

    // Collect midpoints of silence gaps >= 200ms (4 windows)
    const pauseMidpoints: number[] = [];
    let runStart = -1;
    for (let w = firstSpeechWin; w <= lastSpeechWin; w++) {
      if (rms[w] < silenceThresh) {
        if (runStart === -1) runStart = w;
      } else {
        if (runStart !== -1 && w - runStart >= 4) {
          pauseMidpoints.push(((runStart + w) / 2) * winSec);
        }
        runStart = -1;
      }
    }

    // Distribute lines proportionally across [speechStart, speechEnd], snapping boundaries to nearest pause
    const weights = lines.map(lineWeight);
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    const usable = Math.max(1, speechEnd - speechStart);

    const boundaries: number[] = [speechStart];
    let acc = 0;
    for (let i = 0; i < lines.length - 1; i++) {
      acc += weights[i];
      const ideal = speechStart + (acc / totalWeight) * usable;
      const searchRadius = Math.min(2.2, (weights[i] / totalWeight) * usable * 0.45);
      let best = ideal;
      let bestDist = searchRadius;
      for (const p of pauseMidpoints) {
        const d = Math.abs(p - ideal);
        if (d < bestDist && p > boundaries[boundaries.length - 1] + 0.35) {
          bestDist = d;
          best = p;
        }
      }
      boundaries.push(best);
    }
    boundaries.push(speechEnd);

    return lines.map((line, i) => ({
      id: line.id,
      start: line.startTime ?? boundaries[i],
      end: line.endTime ?? boundaries[i + 1],
    }));
  } catch {
    return computeProportionalSegments(lines, fallbackDuration);
  }
}

export function formatTimeMmSs(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}
