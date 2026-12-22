/**
 * The hero's need chooser on the home page ("Dua të …"): common needs, each pointing to the
 * program that answers it. Shown in this order; `program` is a program id (the file name in
 * src/content/programs/). `PILL_NAMES` are the short program names on the option pills.
 */
export interface Need {
  /** Completes "Dua të …". */
  text: string;
  program: string;
}

export const NEEDS: Need[] = [
  { text: 'kuptoj çfarë di të bëjë AI dhe ku gabon', program: 'bazat-e-ai' },
  { text: 'shkruaj prompt-e që japin përgjigje të mira', program: 'bazat-e-ai' },
  { text: 'përgatis planin e një ore mësimi', program: 'ai-per-mesuesit' },
  { text: 'krijoj kuize nga teksti shkollor', program: 'ai-per-mesuesit' },
  { text: 'përgatis materiale për nivele të ndryshme', program: 'ai-per-mesuesit' },
  { text: 'shkurtoj kohën për raportet e përsëritura', program: 'profesionet-e-zyres' },
  { text: 'u përgjigjem email-eve më shpejt', program: 'profesionet-e-zyres' },
  { text: 'ndërtoj një asistent që punon me dokumentet tona', program: 'ekipet-teknike' },
  { text: 'vendos ku ia vlen AI në organizatë', program: 'ai-per-drejtuesit' },
  { text: 'nis me një plan 90-ditor për AI', program: 'ai-per-drejtuesit' },
];

/** The placeholder that rotates in the empty field (the first one stays under reduced motion). */
export const NEED_EXAMPLES = [
  'përgatis planin e një ore mësimi…',
  'shkurtoj kohën për raportet e përsëritura…',
  'kuptoj ku gabon AI dhe si ta kontrolloj…',
  'vendos ku ia vlen AI në organizatë…',
  'ndërtoj një asistent për dokumentet tona…',
];

export const PILL_NAMES: Record<string, string> = {
  'bazat-e-ai': 'Bazat e AI',
  'ai-per-mesuesit': 'AI për Mësuesit',
  'profesionet-e-zyres': 'Profesionet e Zyrës',
  'ekipet-teknike': 'Ekipet Teknike',
  'ai-per-drejtuesit': 'AI për Drejtuesit',
};
