/**
 * Per-browser learning progress, kept in localStorage (no accounts).
 * Shape: { [program]: string[] } with the slugs of finished units.
 * Every access is wrapped in try/catch: storage can be blocked or empty.
 */
import { PROGRESS_KEY } from '../data/materials';

type Progress = Record<string, string[]>;

function load(): Progress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    const data = raw ? JSON.parse(raw) : {};
    return data && typeof data === 'object' ? data : {};
  } catch {
    return {};
  }
}

function save(data: Progress) {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
  } catch {
    // Storage unavailable: progress simply is not kept.
  }
}

export function finishedUnits(program: string): Set<string> {
  return new Set(load()[program] ?? []);
}

export function setUnitFinished(program: string, slug: string, finished: boolean) {
  const data = load();
  const list = new Set(data[program] ?? []);
  if (finished) list.add(slug);
  else list.delete(slug);
  data[program] = [...list];
  save(data);
}
