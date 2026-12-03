/**
 * Stable element ids for components that need them (labels, aria-labelledby).
 * Derived from the component's content, so every build produces the same HTML.
 * Two identical components on one page would share an id: pass a different seed.
 */
export function stableId(prefix: string, seed: unknown): string {
  const text = JSON.stringify(seed);
  let hash = 5381;
  for (let i = 0; i < text.length; i++) hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
  return `${prefix}-${(hash >>> 0).toString(36)}`;
}
