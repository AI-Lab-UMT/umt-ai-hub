/**
 * Stages of a program's learning materials. They come from the program page
 * (page.path.stages in src/content/programs/<program>.md), so the materials and the program
 * page always show the same four stages. A stage's id is the ASCII slug of its verb
 * ("Përdorni" -> "perdorni"); units in src/data/materials.ts refer to it in `stage`.
 */
import { getEntry } from 'astro:content';
import { MATERIALS } from '../data/materials';

export interface Stage {
  id: string;
  /** The verb shown on the site, e.g. "Kontrolloni". */
  name: string;
  /** The key stage ("Hapi më i rëndësishëm"). */
  key: boolean;
}

/** "Përdorni" -> "perdorni", "Vlerësoni" -> "vleresoni". */
export function stageId(verb: string): string {
  return verb
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * The stages of a program, in order. Fails the build if the program has no program page or
 * if one of its units names a stage that the program page doesn't have.
 */
export async function getStages(program: string): Promise<Stage[]> {
  const entry = await getEntry('programs', program);
  if (!entry) {
    throw new Error(`Materials for "${program}": no program page src/content/programs/${program}.md.`);
  }
  const stages = entry.data.page.path.stages.map((s) => ({ id: stageId(s.verb), name: s.verb, key: s.key }));
  const ids = stages.map((s) => s.id);
  for (const unit of MATERIALS[program]?.units ?? []) {
    if (!ids.includes(unit.stage)) {
      throw new Error(
        `Materials for "${program}": unit ${unit.number} "${unit.slug}" has stage "${unit.stage}", ` +
          `which is not one of the program's stages: ${ids.join(', ')}. ` +
          `Fix it in src/data/materials.ts (stages come from page.path.stages in src/content/programs/${program}.md).`,
      );
    }
  }
  return stages;
}
