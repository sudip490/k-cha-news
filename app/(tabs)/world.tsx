import React from 'react';
import { FeedView } from '@/components/FeedView';
import { useLanguage } from '@/i18n/LanguageContext';

/** International channel (/today/international.json). */
export default function WorldScreen() {
  const { lang } = useLanguage();
  const subtitle =
    lang === 'ne'
      ? 'विदेश, बहुपक्षीय निकाय, विदेशी व्यक्तित्व र नेपाली डायस्पोरासँग सम्बन्धित समाचार।'
      : 'Stories anchored to foreign countries, multilaterals, world figures and the diaspora.';
  return <FeedView feed="international" briefingKey="briefingWorld" subtitle={subtitle} />;
}
