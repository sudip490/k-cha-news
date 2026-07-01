import { useEffect, useState } from 'react';
import type { Lang } from '@/i18n/strings';
import { tokenizeWithOffsets } from '@/utils/narration';

/**
 * Drives a karaoke-style highlight while narration plays.
 *
 * expo-speech's word-boundary callback is unreliable on Android, so instead of
 * depending on it we estimate each word's spoken duration from its length and
 * advance the highlight on a timer. It's approximate (can drift slightly from
 * the audio) but works on every platform and conveys "where I am" in the text.
 *
 * Returns the absolute char offset of the word currently highlighted, or -1.
 */
export function useSpeechHighlight(active: boolean, text: string, lang: Lang): number {
  const [charIndex, setCharIndex] = useState(-1);

  useEffect(() => {
    if (!active) {
      setCharIndex(-1);
      return;
    }
    const words = tokenizeWithOffsets(text, 0).filter((t) => t.isWord);
    if (words.length === 0) {
      setCharIndex(-1);
      return;
    }

    // Approximate speaking speed (characters per second). Nepali rate is set
    // slightly slower in the speech engine, so estimate slower here too.
    const cps = lang === 'ne' ? 9.5 : 13.5;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (i >= words.length) return;
      const w = words[i];
      setCharIndex(w.start);
      const durationMs = Math.max(170, ((w.end - w.start + 1) / cps) * 1000);
      i += 1;
      timer = setTimeout(step, durationMs);
    };

    // Small lead-in to roughly match the audio start latency.
    timer = setTimeout(step, 250);

    return () => clearTimeout(timer);
  }, [active, text, lang]);

  return charIndex;
}
