/**
 * Learning materials plan, one entry per program that has materials.
 * The plan lists every unit, written or not; a unit page exists once its MDX file
 * is in src/content/units/<program>/<slug>.mdx. Unwritten units show as "Së shpejti".
 * The stages come from the program page (page.path.stages); each unit's `stage` is the id of
 * one of them, e.g. 'kontrolloni' (see src/lib/stages.ts). A wrong id fails the build.
 */
import type { IconName } from '../lib/icons';

export interface PlannedUnit {
  /** "01" to "06"; "★" for the final task. */
  number: string;
  /** URL slug, same as the MDX file name. */
  slug: string;
  title: string;
  /** The unit's one big idea, in one line. */
  idea: string;
  stage: StageId;
  minutes: number;
  /** Marks the unit of the key stage ("Hapi më i rëndësishëm"). */
  key?: boolean;
  final?: boolean;
}

/** The ASCII slug of a stage verb on the program page, e.g. 'perdorni' (see src/lib/stages.ts). */
export type StageId = string;

/** A card in the overview's resources section: a link when `href` is set, otherwise "Së shpejti". */
export interface Resource {
  icon: IconName;
  /** Icon tint: ai = sky, done = green, source = navy (a document). */
  tone: 'ai' | 'done' | 'source';
  title: string;
  text: string;
  /** Site path, passed through url(). */
  href?: string;
}

export interface ProgramMaterials {
  program: string;
  lead: string;
  /** What participants bring, in the overview facts. */
  needs: string;
  /** "Ju duhen" on unit pages; defaults to `needs`. */
  unitNeeds?: string;
  /** Heading of the overview's "Çfarë krijoni" card. */
  makesHeading?: string;
  /** Heading of the overview's unit map. */
  mapHeading?: string;
  makes: { title: string; text: string; icon: IconName; tone: 'ai' | 'check' | 'data' | 'decision' }[];
  example: { name: string; role: string; text: string };
  units: PlannedUnit[];
  /** The overview's resources section; not shown when empty. */
  resources?: Resource[];
}

export const MATERIALS: Record<string, ProgramMaterials> = {
  'bazat-e-ai': {
    program: 'bazat-e-ai',
    lead: 'Gjashtë njësi dhe një detyrë përfundimtare. I përdorni në klasë gjatë trajnimit dhe i rihapni sa herë t’ju duhen në punë.',
    needs: 'Laptop dhe një mjet AI',
    unitNeeds: 'Laptop dhe një mjet AI, cilido qoftë',
    makesHeading: 'Në fund të ditës keni katër gjëra për punën tuaj.',
    mapHeading: 'Nga të kuptuarit, te zbatimi.',
    makes: [
      { title: 'Prompt-e të gatshme', text: 'Për detyrat që bëni më shpesh', icon: 'pen', tone: 'ai' },
      { title: 'Listë kontrolli', text: 'Para se t’i besoni një përgjigjeje', icon: 'shield', tone: 'check' },
      { title: 'Rregullat për të dhënat', text: 'Çfarë ndani dhe çfarë jo', icon: 'lock', tone: 'data' },
      { title: 'Një detyrë e përfunduar', text: 'Nga puna juaj, me AI, e kontrolluar', icon: 'briefcase', tone: 'decision' },
    ],
    example: {
      name: 'Elira',
      role: 'Specialiste në administratë',
      text: 'Elira punon në zyrën e një kompanie shpërndarjeje në Durrës. Në çdo njësi ndjekim një detyrë të saj, nga një email i vështirë te raporti i muajit.',
    },
    units: [
      { number: '01', slug: 'si-funksionon-ai', title: 'Si funksionon AI', idea: 'Parashikon fjalën tjetër. Nuk e kërkon faktin.', stage: 'kuptoni', minutes: 50 },
      { number: '02', slug: 'ku-ndihmon-ku-gabon', title: 'Ku ndihmon, ku gabon', idea: 'Pyetja e parë: kush i sjell faktet?', stage: 'kuptoni', minutes: 50 },
      { number: '03', slug: 'prompt-i-i-mire', title: 'Prompt-i i mirë', idea: 'Kontekst, detyrë, format dhe një shembull.', stage: 'perdorni', minutes: 50 },
      { number: '04', slug: 'ai-me-dokumentet-tuaja', title: 'AI me dokumentet tuaja', idea: 'Punoni nga dokumenti, jo nga kujtesa e AI.', stage: 'perdorni', minutes: 50 },
      { number: '05', slug: 'si-kontrollohet-nje-pergjigje', title: 'Si kontrollohet një përgjigje', idea: 'Një rutinë e shkurtër para se t’i besoni.', stage: 'kontrolloni', minutes: 50, key: true },
      { number: '06', slug: 'te-dhenat', title: 'Të dhënat', idea: 'Çfarë nuk i jepet kurrë AI, dhe pse.', stage: 'kontrolloni', minutes: 50 },
      { number: '★', slug: 'detyra-perfundimtare', title: 'Detyra përfundimtare', idea: 'Një detyrë reale nga puna juaj, nga fillimi deri në fund, me AI dhe me kontrollin tuaj.', stage: 'zbatoni', minutes: 90, final: true },
    ],
    resources: [
      { icon: 'book', tone: 'ai', title: 'Fjalorth', text: 'Termat e AI të shpjeguar thjesht, me një shembull për secilin.' },
      { icon: 'calendar', tone: 'done', title: 'Pas trajnimit', text: 'Tri detyra të vogla në dy javë, që AI të bëhet pjesë e punës.' },
      { icon: 'doc', tone: 'source', title: 'Rregullorja shembull', text: 'Dokument i shpikur për ushtrimet me dokumente.', href: '/materiale/bazat-e-ai/rregullorja-shembull/' },
    ],
  },
};

/** The seven steps every unit follows (same names as the home page method). */
export const UNIT_STEPS = [
  { label: 'Pse ka rëndësi', icon: 'briefcase' },
  { label: 'Ideja kryesore', icon: 'bulb' },
  { label: 'Demonstrim', icon: 'screen' },
  { label: 'Ushtrim', icon: 'pen' },
  { label: 'Kontrolloni', icon: 'shield', key: true },
  { label: 'Si ta përdorni në punën tuaj', icon: 'bookmark' },
  { label: 'Ku gabon', icon: 'alert' },
] as const satisfies readonly { label: string; icon: IconName; key?: boolean }[];

/** localStorage key for per-browser progress: { [program]: string[] of unit slugs }. */
export const PROGRESS_KEY = 'umt-ai-hub:progress';
