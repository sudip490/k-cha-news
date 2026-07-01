/** Helpers for building the spoken string and mapping word offsets to spans. */

/** The exact text passed to TTS — must match what we tokenize for highlighting. */
export function narrationText(title: string, summary: string | null): string {
  return summary ? `${title}. ${summary}` : title;
}

/** Char offset where the summary begins inside the narration ('. ' = 2 chars). */
export function summaryOffset(title: string): number {
  return title.length + 2;
}

export interface Token {
  text: string;
  start: number;
  end: number;
  isWord: boolean;
}

/**
 * Split text into word/whitespace tokens, each tagged with its absolute char
 * range (offset by `base`). Used to find which word the TTS boundary points at.
 */
export function tokenizeWithOffsets(text: string, base = 0): Token[] {
  const out: Token[] = [];
  let off = base;
  for (const part of text.split(/(\s+)/)) {
    if (part.length === 0) continue;
    out.push({
      text: part,
      start: off,
      end: off + part.length,
      isWord: !/^\s+$/.test(part),
    });
    off += part.length;
  }
  return out;
}
