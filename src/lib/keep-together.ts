/**
 * Splits a text so that words joined by a hyphen after a number ("90-ditor") can be kept on one
 * line: render the parts with `keep: true` inside a white-space: nowrap span.
 */
export function keepTogether(text: string): { text: string; keep: boolean }[] {
  return text.split(/(\d+-\p{L}+)/u).filter(Boolean).map((part) => ({ text: part, keep: /^\d+-\p{L}+$/u.test(part) }));
}
