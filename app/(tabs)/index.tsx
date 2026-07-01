import React from 'react';
import { FeedView } from '@/components/FeedView';

/** Today — the bare homepage feed (/today.json). */
export default function TodayScreen() {
  return <FeedView feed="today" briefingKey="briefingToday" />;
}
