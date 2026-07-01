import * as Speech from 'expo-speech';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Lang } from '@/i18n/strings';

/** Map app language → a platform TTS BCP-47 locale. */
function localeFor(lang: Lang): string {
  return lang === 'ne' ? 'ne-NP' : 'en-US';
}

let voicesCache: Speech.Voice[] | null = null;
async function loadVoices(): Promise<Speech.Voice[]> {
  if (voicesCache) return voicesCache;
  try {
    voicesCache = await Speech.getAvailableVoicesAsync();
  } catch {
    voicesCache = [];
  }
  return voicesCache;
}

/**
 * Choose the most natural-sounding installed voice for a language.
 * Prefers "Enhanced" quality (Google network / iOS premium voices) and, among
 * those, voices whose name hints at a modern neural voice. Falls back to any
 * matching voice, then to the platform default (undefined).
 */
function pickVoice(voices: Speech.Voice[], locale: Lang): string | undefined {
  const base = localeFor(locale).split('-')[0];
  const matches = voices.filter((v) => v.language?.toLowerCase().startsWith(base));
  if (matches.length === 0) return undefined;

  const enhanced = matches.filter((v) => v.quality === Speech.VoiceQuality.Enhanced);
  const pool = enhanced.length ? enhanced : matches;

  const natural = pool.find((v) =>
    /network|neural|natural|wavenet|enhanced|premium|siri|samantha|aria|jenny|female/i.test(
      `${v.identifier} ${v.name ?? ''}`,
    ),
  );
  return (natural ?? pool[0]).identifier;
}

/**
 * Single-active text-to-speech controller with the best available device voice.
 *
 * Every `speak()` is tagged with a unique token so a stale "stopped" callback
 * (e.g. when narration restarts after a language flip) can't reset the new
 * utterance's state — keeping the play/pause button in sync.
 */
export function useSpeech() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const tokenRef = useRef(0);
  const currentIdRef = useRef<string | null>(null);
  const voiceRef = useRef<{ en?: string; ne?: string }>({});

  useEffect(() => {
    loadVoices().then((voices) => {
      voiceRef.current = {
        en: pickVoice(voices, 'en'),
        ne: pickVoice(voices, 'ne'),
      };
    });
  }, []);

  const stop = useCallback(() => {
    tokenRef.current += 1; // invalidate in-flight callbacks
    currentIdRef.current = null;
    Speech.stop();
    setSpeakingId(null);
  }, []);

  const speak = useCallback((id: string, text: string, lang: Lang) => {
    const token = (tokenRef.current += 1);
    currentIdRef.current = id;
    Speech.stop();
    setSpeakingId(id);

    const finish = () => {
      if (tokenRef.current === token) {
        currentIdRef.current = null;
        setSpeakingId(null);
      }
    };

    Speech.speak(text, {
      language: localeFor(lang),
      voice: voiceRef.current[lang],
      pitch: 1.0,
      rate: lang === 'ne' ? 0.92 : 0.98,
      onDone: finish,
      onStopped: finish,
      onError: finish,
    });
  }, []);

  const toggle = useCallback(
    (id: string, text: string, lang: Lang) => {
      if (currentIdRef.current === id) stop();
      else speak(id, text, lang);
    },
    [speak, stop],
  );

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  return { speakingId, speak, stop, toggle };
}
