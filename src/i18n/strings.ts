/** UI string table. Keys are stable; values are per-language. */

export type Lang = 'en' | 'ne';

export const UI = {
  appName: { en: 'K cha news', ne: 'के छ न्युज' },
  tagline: {
    en: "Today's Nepali news, clustered",
    ne: 'आजको नेपाली समाचार, एकै ठाउँमा',
  },

  // Tabs
  tabToday: { en: 'Today', ne: 'आज' },
  tabFinance: { en: 'Finance', ne: 'अर्थ' },
  tabWorld: { en: 'World', ne: 'विश्व' },
  tabSearch: { en: 'Search', ne: 'खोज' },
  tabReels: { en: 'Reels', ne: 'रिल' },
  tabSettings: { en: 'Settings', ne: 'सेटिङ' },

  // Reels / listen
  listen: { en: 'Listen', ne: 'सुन्नुहोस्' },
  pause: { en: 'Pause', ne: 'रोक्नुहोस्' },
  fullStory: { en: 'Full story', ne: 'पूरा समाचार' },
  reelSwipeHint: { en: 'Swipe up for the next story', ne: 'अर्को समाचारका लागि माथि स्वाइप गर्नुहोस्' },

  // Search
  searchPlaceholder: { en: "Search today's news", ne: 'आजको समाचार खोज्नुहोस्' },
  searchClear: { en: 'Clear search', ne: 'खोज हटाउनुहोस्' },
  searchHint: {
    en: "Search across today's stories by keyword, topic, or publisher.",
    ne: 'मुख्य शब्द, विषय वा प्रकाशकद्वारा आजका समाचार खोज्नुहोस्।',
  },
  searchNoResults: { en: 'No matching stories', ne: 'मिल्दो समाचार भेटिएन' },
  searchNoResultsHint: {
    en: "Try a different keyword. Search covers stories loaded from today's feeds.",
    ne: 'अर्को शब्द प्रयास गर्नुहोस्। खोजले आजका फिडमा लोड भएका समाचार समेट्छ।',
  },
  result_one: { en: 'result', ne: 'नतिजा' },
  result_other: { en: 'results', ne: 'नतिजा' },

  // Feed
  heroLabel: { en: 'TOP STORY', ne: 'मुख्य समाचार' },
  sectionLatest: { en: 'Latest stories', ne: 'ताजा समाचार' },
  briefingToday: { en: "Today's briefing", ne: 'आजको ब्रिफिङ' },
  briefingFinance: { en: 'Money & markets', ne: 'अर्थ र बजार' },
  briefingWorld: { en: 'Nepal & the world', ne: 'नेपाल र विश्व' },
  pullToRefresh: { en: 'Pull to refresh', ne: 'ताजा गर्न तान्नुहोस्' },
  noStories: { en: 'No stories right now', ne: 'अहिले कुनै समाचार छैन' },
  noStoriesHint: {
    en: 'The feed can be empty during low-news windows. Try again shortly.',
    ne: 'समाचार कम भएको बेला फिड खाली हुन सक्छ। केही बेरमा फेरि प्रयास गर्नुहोस्।',
  },
  loadingStories: { en: 'Loading stories…', ne: 'समाचार लोड हुँदै…' },
  updatedJustNow: { en: 'Updated just now', ne: 'भर्खरै अद्यावधिक' },

  // Errors
  somethingWrong: { en: 'Something went wrong', ne: 'केही गडबड भयो' },
  retry: { en: 'Try again', ne: 'फेरि प्रयास गर्नुहोस्' },

  // Story / sources
  sources: { en: 'Sources', ne: 'स्रोतहरू' },
  source_one: { en: 'source', ne: 'स्रोत' },
  source_other: { en: 'sources', ne: 'स्रोतहरू' },
  readFullStory: { en: 'Read full story & all sources', ne: 'पूरा समाचार र सबै स्रोत' },
  recommended: { en: 'Recommended for you', ne: 'तपाईंका लागि सिफारिस' },
  openCluster: { en: 'Open on K cha khabar', ne: 'के छ खबरमा खोल्नुहोस्' },
  firstReported: { en: 'First reported', ne: 'पहिलो रिपोर्ट' },
  lastUpdated: { en: 'Last updated', ne: 'पछिल्लो अद्यावधिक' },
  openPublisher: { en: 'Open article', ne: 'लेख खोल्नुहोस्' },
  share: { en: 'Share', ne: 'सेयर' },
  noSummary: { en: 'No summary available.', ne: 'सारांश उपलब्ध छैन।' },
  alsoCovered: {
    en: 'Also covered by other publishers — see the full list on the story page.',
    ne: 'अन्य सञ्चारमाध्यमले पनि समेटेका छन् — पूरा सूची समाचार पृष्ठमा हेर्नुहोस्।',
  },

  // Settings
  appearance: { en: 'Appearance', ne: 'रूप' },
  language: { en: 'Language', ne: 'भाषा' },
  themeSystem: { en: 'System', ne: 'प्रणाली' },
  themeLight: { en: 'Light', ne: 'उज्यालो' },
  themeDark: { en: 'Dark', ne: 'अँध्यारो' },
  langEnglish: { en: 'English', ne: 'अंग्रेजी' },
  langNepali: { en: 'नेपाली', ne: 'नेपाली' },
  about: { en: 'About', ne: 'बारेमा' },
  aboutBody: {
    en: 'This app reads the public K cha khabar feed, which clusters today\'s headlines from 35+ Nepali newsrooms. Tap any story to read summaries and jump to the original publishers.',
    ne: 'यो एपले के छ खबरको सार्वजनिक फिड पढ्छ, जसले ३५+ नेपाली सञ्चारमाध्यमका आजका मुख्य समाचार एकै ठाउँमा ल्याउँछ। कुनै पनि समाचारमा थिचेर सारांश पढ्नुहोस् र मूल स्रोतमा जानुहोस्।',
  },
  visitWebsite: { en: 'Visit kchakhabar.com', ne: 'kchakhabar.com हेर्नुहोस्' },
  poweredBy: { en: 'via K cha khabar', ne: 'के छ खबर मार्फत' },
  dataNote: {
    en: 'Headlines & summaries via the K cha khabar API. Images are served by each publisher.',
    ne: 'शीर्षक र सारांश के छ खबर API मार्फत। तस्बिरहरू सम्बन्धित सञ्चारमाध्यमबाट।',
  },

  // Relative time
  ago_now: { en: 'just now', ne: 'भर्खरै' },
  ago_min: { en: 'm ago', ne: ' मिनेट अघि' },
  ago_hr: { en: 'h ago', ne: ' घण्टा अघि' },
  ago_day: { en: 'd ago', ne: ' दिन अघि' },
} as const;

export type UiKey = keyof typeof UI;
