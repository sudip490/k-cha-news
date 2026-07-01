import React from 'react';
import { FeedView } from '@/components/FeedView';
import { useLanguage } from '@/i18n/LanguageContext';

/** Finance channel (/today/finance.json). */
export default function FinanceScreen() {
  const { lang } = useLanguage();
  const subtitle =
    lang === 'ne'
      ? 'बैंक, बीमा, जलविद्युत, नेप्से, राष्ट्र बैंक र अर्थतन्त्रसँग जोडिएका समाचार।'
      : 'Banks, insurers, hydropower, NEPSE, Nepal Rastra Bank and the wider economy.';
  return <FeedView feed="finance" briefingKey="briefingFinance" subtitle={subtitle} />;
}
