# K cha news — Mobile App

A polished, premium React Native (Expo) news reader powered by the public
[K cha khabar](https://kchakhabar.com) feed — today's Nepali news, clustered
from 35+ newsrooms, with bilingual (English / नेपाली) headlines and summaries.

> The app is branded **K cha news**; the upstream data source it reads and
> credits is **K cha khabar** (kchakhabar.com).

Built against the public v1 API: `https://kchakhabar.com/api/v1/today.json`
(no auth, CORS-enabled).

---

## Features

- **Three feeds** — Today, Finance (अर्थ), and World/International (विश्व),
  each a separate API channel, in a bottom tab bar.
- **Search** — a dedicated tab that filters across all loaded stories by
  keyword, topic, or publisher, in both languages. The v1 API has no search
  endpoint, so this is an instant client-side filter over the fetched feeds.
- **Bilingual** — instant EN ⇄ नेपाली toggle in the header; choice persists.
  Headlines and summaries fall back gracefully when one language is missing.
- **Story detail** — full-bleed hero image, English **and** Nepali summaries,
  first-reported / last-updated metadata, the list of contributing publishers
  (each opens the original article in an in-app browser), and a "read all
  sources" link to the canonical cluster page (UTM params preserved per the
  API's attribution request).
- **Light / Dark / System** themes; choice persists.
- **Resilient UI** — shimmer skeletons on first load, friendly empty state for
  low-news windows, error state with retry, and image fallbacks for publishers
  that block hotlinking.
- **Respects the API cache contract** — React Query mirrors the 5-minute
  freshness window; refresh happens on focus / reconnect / pull-to-refresh, not
  on a tight timer (the docs ask clients not to poll faster than once a minute).
- **Pull-to-refresh** and offline-tolerant caching via TanStack Query.

---

## Tech stack

| Concern        | Choice                                  |
| -------------- | --------------------------------------- |
| Framework      | Expo SDK 52 (React Native 0.76)         |
| Language       | TypeScript (strict)                     |
| Navigation     | Expo Router (file-based, typed routes)  |
| Data / caching | TanStack Query (React Query) v5         |
| Images         | `expo-image` (disk cache + blurhash)    |
| Storage        | `@react-native-async-storage`           |
| Icons          | `@expo/vector-icons` (Ionicons)         |

---

## Getting started

> Requires Node 18+ and the **Expo Go** app on your phone (iOS/Android), or an
> Android emulator / iOS simulator.

```bash
# 1. Install dependencies (already done if node_modules exists)
npm install

# 2. Start the dev server
npm start
```

Then:

- **Phone:** scan the QR code with **Expo Go** (Android) or the Camera app (iOS).
- **Android emulator:** press `a` in the terminal (or `npm run android`).
- **iOS simulator (macOS):** press `i` (or `npm run ios`).

### Useful scripts

```bash
npm start          # Expo dev server (QR code)
npm run android    # open on Android device/emulator
npm run ios        # open on iOS simulator (macOS only)
npm run typecheck  # tsc --noEmit
```

---

## Project structure

```
app/                         # Expo Router routes (file = screen)
  _layout.tsx                #   providers + root stack
  (tabs)/
    _layout.tsx              #   bottom tab navigator
    index.tsx                #   Today   → /today.json
    finance.tsx              #   Finance → /today/finance.json
    world.tsx                #   World   → /today/international.json
    search.tsx               #   client-side search over loaded feeds
    settings.tsx             #   theme + language + about
  story/[id].tsx             #   story detail

src/
  api/        client.ts, types.ts, queryClient.ts   # API + caching policy
  hooks/      useFeed.ts                             # React Query hooks
  i18n/       LanguageContext.tsx, strings.ts        # EN/NE strings + helpers
  theme/      ThemeContext.tsx, palette.ts, tokens.ts
  components/ StoryCard, HeroStoryCard, FeedView, SearchBar, ... # reusable UI
  utils/      time.ts, publisher.ts, search.ts        # formatting + filtering
```

---

## How the API is used

| App surface            | Endpoint                                  |
| ---------------------- | ----------------------------------------- |
| Today tab              | `GET /api/v1/today.json?limit=40`         |
| Finance tab            | `GET /api/v1/today/finance.json?limit=40` |
| World tab              | `GET /api/v1/today/international.json`     |
| Story detail           | resolved from cached feed data            |

The v1 API has no single-story lookup, so the detail screen reuses the cluster
object already loaded for the lists (see `useStoryById`). All network code lives
in `src/api/client.ts`; the limit is configurable via `DEFAULT_LIMIT`.

---

## Customization

- **Brand color** — `src/theme/palette.ts` (`BRAND` = `#C8102E`).
- **Page size** — `DEFAULT_LIMIT` in `src/api/client.ts` (max 100).
- **UI copy / translations** — `src/i18n/strings.ts`.
- **App icon / splash** — replace the PNGs in `assets/` (currently generated
  placeholders) and the colors in `app.json`.

---

## Attribution

Headlines and summaries come from the K cha khabar API, which aggregates 35+
Nepali newsrooms. Each story links back to its cluster page (where every
original source is listed) and to the publishers directly. Cover images are
served by — and attributed to — each publisher; this app does not host or proxy
them. A "via K cha khabar" credit links back to the site, as the docs request.
