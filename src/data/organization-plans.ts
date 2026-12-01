/**
 * Example training plans shown on the organizations page (/organizatat/).
 * Each team gets one or two program blocks: "step1" and "step2" are the two columns,
 * "both" spans them (standalone programs). Program ids match src/content/programs/.
 * Names and colours come from the programs collection; only the short label and
 * duration shown in the block are set here.
 */
export type ProgramId = 'bazat-e-ai' | 'ai-per-mesuesit' | 'profesionet-e-zyres' | 'ekipet-teknike' | 'ai-per-drejtuesit';

export const BLOCK_LABELS: Record<ProgramId, { label: string; duration: string }> = {
  'bazat-e-ai': { label: 'Bazat e AI', duration: '1 ditë' },
  'ai-per-mesuesit': { label: 'AI për Mësuesit', duration: '2 ditë' },
  'profesionet-e-zyres': { label: 'Profesionet e Zyrës', duration: '3 ditë + ndjekje' },
  'ekipet-teknike': { label: 'Ekipet Teknike', duration: '5 ditë + projekt' },
  'ai-per-drejtuesit': { label: 'AI për Drejtuesit', duration: '1–2 ditë' },
};

export interface Lane {
  team: string;
  size: string;
  blocks: { program: ProgramId; column: 'step1' | 'step2' | 'both' }[];
}

export interface Plan {
  id: string;
  label: string;
  note: string;
  lanes: Lane[];
}

/** Header card: one example organisation, team by team. */
export const HERO_PLAN: { team: string; program: ProgramId }[] = [
  { team: 'Drejtuesit', program: 'ai-per-drejtuesit' },
  { team: 'Gjithë stafi', program: 'bazat-e-ai' },
  { team: 'Financa, HR', program: 'profesionet-e-zyres' },
  { team: 'Ekipi IT', program: 'ekipet-teknike' },
];

export const PLANS: Plan[] = [
  {
    id: 'kompani',
    label: 'Kompani',
    note: 'Shembull për një kompani me rreth 60 punonjës. Programet dhe radha përshtaten në takim.',
    lanes: [
      { team: 'Drejtuesit', size: '6 vetë', blocks: [{ program: 'ai-per-drejtuesit', column: 'both' }] },
      {
        team: 'Financa dhe HR',
        size: '14 vetë',
        blocks: [
          { program: 'bazat-e-ai', column: 'step1' },
          { program: 'profesionet-e-zyres', column: 'step2' },
        ],
      },
      { team: 'Ekipi IT', size: '8 vetë', blocks: [{ program: 'ekipet-teknike', column: 'both' }] },
      { team: 'Shitje dhe klientë', size: '25 vetë', blocks: [{ program: 'bazat-e-ai', column: 'step1' }] },
    ],
  },
  {
    id: 'institucion',
    label: 'Institucion publik',
    note: 'Shembull për një institucion publik. Të dhënat e qytetarëve nuk përdoren kurrë gjatë trajnimit.',
    lanes: [
      { team: 'Drejtoria', size: '8 vetë', blocks: [{ program: 'ai-per-drejtuesit', column: 'both' }] },
      {
        team: 'Administrata',
        size: '20 vetë',
        blocks: [
          { program: 'bazat-e-ai', column: 'step1' },
          { program: 'profesionet-e-zyres', column: 'step2' },
        ],
      },
      { team: 'Shërbimi ndaj qytetarëve', size: '25 vetë', blocks: [{ program: 'bazat-e-ai', column: 'step1' }] },
    ],
  },
  {
    id: 'shkolle',
    label: 'Shkollë',
    note: 'Shembull për një shkollë. Mësuesit punojnë me lëndët dhe klasat e tyre.',
    lanes: [
      { team: 'Drejtoria', size: '4 vetë', blocks: [{ program: 'ai-per-drejtuesit', column: 'both' }] },
      {
        team: 'Mësuesit',
        size: '30 vetë',
        blocks: [
          { program: 'bazat-e-ai', column: 'step1' },
          { program: 'ai-per-mesuesit', column: 'step2' },
        ],
      },
      { team: 'Sekretaria', size: '5 vetë', blocks: [{ program: 'bazat-e-ai', column: 'step1' }] },
    ],
  },
];
