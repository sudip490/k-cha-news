import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Story } from '@/api/types';
import { UI, type Lang, type UiKey } from './strings';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Translate a UI string key. */
  t: (key: UiKey) => string;
}

const STORAGE_KEY = 'kck.lang';

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored === 'en' || stored === 'ne') setLangState(stored);
      })
      .catch(() => {});
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
  }, []);

  const t = useCallback((key: UiKey) => UI[key][lang] ?? UI[key].en, [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

/**
 * Pick the best headline for the current language, gracefully falling back to
 * the other language when one side is null (the API guarantees topic_en but
 * topic_ne / summaries can be null).
 */
export function pickTopic(story: Story, lang: Lang): string {
  if (lang === 'ne') return story.topic_ne ?? story.topic_en;
  return story.topic_en ?? story.topic_ne ?? '';
}

export function pickSummary(story: Story, lang: Lang): string | null {
  if (lang === 'ne') return story.summary_ne ?? story.summary_en;
  return story.summary_en ?? story.summary_ne;
}
