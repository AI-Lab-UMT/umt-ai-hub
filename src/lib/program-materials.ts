/**
 * Shared facts about programs and their learning materials, for the home grid and the
 * materials index (/materiale/). Everything comes from the programs collection,
 * src/data/materials.ts and the program's stages (src/lib/stages.ts); nothing is per program.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { MATERIALS, type PlannedUnit } from '../data/materials';
import { getStages, type Stage } from './stages';
import { url } from './url';

/** Where a program sits on the path, shown as a badge on its card. */
export function pathBadge(id: string, requiresBasics: boolean): string {
  if (id === 'bazat-e-ai') return 'Nisni këtu';
  return requiresBasics ? 'Pas Bazave' : 'Program më vete';
}

/** One stage of a program's path: its units in plan order, the final task last. */
export interface PathGroup {
  stage: Stage;
  units: PlannedUnit[];
  /** Units in the group that are not the final task. */
  regular: number;
  hasFinal: boolean;
}

/** A unit as the progress scripts need it: slug, whether it has a page, link and the two labels. */
export interface PlanStep {
  slug: string;
  /** Only written units are suggested as the next one (nextStep in src/scripts/progress.ts). */
  written: boolean;
  href: string;
  /** "Njësia 04 · AI me dokumentet tuaja", or "Detyra përfundimtare". */
  label: string;
  /** "Në vijim: 04 · AI me dokumentet tuaja", or "Në vijim: Detyra përfundimtare". */
  next: string;
}

export interface MaterialsSummary {
  id: string;
  entry: CollectionEntry<'programs'>;
  /** Units that are not the final task. */
  units: PlannedUnit[];
  final?: PlannedUnit;
  groups: PathGroup[];
  /** Units with a page, final task not counted, and whether every unit of the plan has one. */
  written: PlannedUnit[];
  complete: boolean;
  /** Every unit, final task included, rounded to the nearest hour. */
  hours: number;
  /** Every unit in plan order, final task included. */
  steps: PlanStep[];
}

export function unitLabel(u: PlannedUnit): string {
  return u.final ? u.title : `Njësia ${u.number} · ${u.title}`;
}

export function nextLabel(u: PlannedUnit): string {
  return u.final ? `Në vijim: ${u.title}` : `Në vijim: ${u.number} · ${u.title}`;
}

/** Programs in home page order. */
export async function programsInOrder(): Promise<CollectionEntry<'programs'>[]> {
  return (await getCollection('programs')).sort((a, b) => a.data.order - b.data.order);
}

/**
 * Programs with materials (the keys of MATERIALS, in MATERIALS order) and upcoming programs
 * (no MATERIALS entry yet, in home page order).
 */
export async function materialsIndex(): Promise<{ withMaterials: MaterialsSummary[]; upcoming: CollectionEntry<'programs'>[] }> {
  const programs = await programsInOrder();
  const written = new Set((await getCollection('units')).map((u) => `${u.data.program}/${u.data.slug}`));
  const withMaterials = await Promise.all(
    Object.keys(MATERIALS).map(async (id) => {
      const entry = programs.find((p) => p.id === id);
      if (!entry) throw new Error(`Materials for "${id}": no program page src/content/programs/${id}.md.`);
      const plan = MATERIALS[id].units;
      const stages = await getStages(id);
      const groups = stages.map((stage) => {
        const inStage = plan.filter((u) => u.stage === stage.id);
        const units = [...inStage.filter((u) => !u.final), ...inStage.filter((u) => u.final)];
        return { stage, units, regular: units.filter((u) => !u.final).length, hasFinal: units.some((u) => u.final) };
      });
      const minutes = plan.reduce((sum, u) => sum + u.minutes, 0);
      const steps = plan.map((u) => ({
        slug: u.slug,
        written: written.has(`${id}/${u.slug}`),
        href: url(`/materiale/${id}/${u.slug}/`),
        label: unitLabel(u),
        next: nextLabel(u),
      }));
      return {
        id,
        entry,
        units: plan.filter((u) => !u.final),
        final: plan.find((u) => u.final),
        written: plan.filter((u) => !u.final && written.has(`${id}/${u.slug}`)),
        complete: plan.every((u) => written.has(`${id}/${u.slug}`)),
        groups,
        hours: Math.round(minutes / 60),
        steps,
      };
    }),
  );
  const upcoming = programs.filter((p) => !(p.id in MATERIALS));
  return { withMaterials, upcoming };
}
