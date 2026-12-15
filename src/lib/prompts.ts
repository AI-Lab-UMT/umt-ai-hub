/**
 * The prompts of a program, read from its units (the single source): every
 * <CopyPrompt label="Modeli · …"> and every <PromptList> item, with the fields that mark a
 * core prompt (core, task, when, check, featured). Used by the prompts page, the end card of
 * a unit, the materials overview, the materials header and the program page.
 *
 * Each unit's MDX is parsed to its syntax tree with satteri (the parser Astro's MDX uses) and
 * the JavaScript inside { } with Vite's parser, so the order of the fields, the quotes and the
 * line breaks don't matter. satteri is in package.json; Vite comes with Astro.
 *
 * The build fails, naming the unit and the prompt, when a core prompt lacks a field or names an
 * unknown task, when a program has more than 3 featured prompts, or when two core prompts of a
 * program get the same id. How to mark one: docs/curriculum/prompt-per-njesine.md.
 */
import { mdxToMdast } from 'satteri';
import { parseAst } from 'vite';
import { MATERIALS, type PromptTask } from '../data/materials';
import { promptId } from './prompt-links';

export interface UnitPrompt {
  /** Slug of the unit the prompt lives in, its number ("01", "★") and title. */
  unit: string;
  unitNumber: string;
  /** The prompt's title, without the "Modeli · " prefix. */
  title: string;
  prompt: string;
  core: boolean;
}

export interface CorePrompt extends UnitPrompt {
  core: true;
  /** Slug of the title; the card's id on the prompts page. */
  id: string;
  task: string;
  when: string;
  check: string;
  featured: boolean;
}

const MAX_FEATURED = 3;
const MODEL_PREFIX = 'Modeli · ';

const sources = import.meta.glob('../content/units/*/*.mdx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/* ---------- Reading the MDX ---------- */

type Fields = Record<string, unknown>;

/** The value of a literal in the syntax tree: strings, numbers, booleans, arrays, objects. */
function literal(node: any): unknown {
  switch (node.type) {
    case 'Literal':
      return node.value;
    case 'TemplateLiteral':
      if (node.expressions.length === 0) return node.quasis[0].value.cooked;
      break;
    case 'ParenthesizedExpression':
      return literal(node.expression);
    case 'ArrayExpression':
      return node.elements.map(literal);
    case 'ObjectExpression':
      return Object.fromEntries(
        node.properties.map((p: any) => {
          if (p.type !== 'Property' || p.computed) throw new Error('only plain fields are allowed');
          return [p.key.name ?? p.key.value, literal(p.value)];
        }),
      );
  }
  throw new Error(`write the value out as plain text (found ${node.type})`);
}

/** The props of a component in the MDX: "text", {expression} or a bare name (true). */
function propsOf(node: any): Fields {
  return Object.fromEntries(
    node.attributes.map((a: any) => {
      if (a.type !== 'mdxJsxAttribute') throw new Error('spread props are not allowed');
      if (a.value === null || a.value === undefined) return [a.name, true];
      if (typeof a.value === 'string') return [a.name, a.value];
      const expression = (parseAst(`(${a.value.value})`) as any).body[0].expression;
      return [a.name, literal(expression)];
    }),
  );
}

/** The fields of every prompt in one unit, in the order of the unit. */
function readUnit(where: string, source: string): Fields[] {
  const found: Fields[] = [];
  const visit = (node: any) => {
    if (node.name === 'CopyPrompt' || node.name === 'PromptList') {
      try {
        const props = propsOf(node);
        if (node.name === 'CopyPrompt') found.push({ ...props, title: props.label });
        else found.push(...(props.items as Fields[]));
      } catch (error) {
        throw new Error(`Prompts of ${where}, <${node.name}> on line ${node.position?.start.line}: ${(error as Error).message}.`);
      }
    }
    node.children?.forEach(visit);
  };
  visit(mdxToMdast(source));
  return found;
}

/* ---------- Checks ---------- */

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

function toPrompt(program: string, tasks: PromptTask[], unit: { slug: string; number: string }, f: Fields): UnitPrompt | CorePrompt {
  const where = `${program}/${unit.slug}`;
  if (!isText(f.title) || !isText(f.prompt)) throw new Error(`Prompts of ${where}: a prompt has no title (label) or no text.`);
  const title = f.title.startsWith(MODEL_PREFIX) ? f.title.slice(MODEL_PREFIX.length) : f.title;
  const base = { unit: unit.slug, unitNumber: unit.number, title, prompt: f.prompt };
  const name = `Prompt "${title}" in ${where}`;
  const marks = ['task', 'when', 'check', 'featured'].filter((key) => f[key] !== undefined);
  if (f.core !== true) {
    if (marks.length > 0) throw new Error(`${name} has ${marks.join(', ')} but is not marked "core".`);
    return { ...base, core: false };
  }
  const { task, when, check } = f;
  if (!isText(task) || !isText(when) || !isText(check)) {
    const missing = ['task', 'when', 'check'].filter((key) => !isText(f[key]));
    throw new Error(`${name} is a core prompt without ${missing.join(', ')}.`);
  }
  if (!tasks.some((t) => t.id === task)) {
    const ids = tasks.map((t) => t.id).join(', ') || 'none';
    throw new Error(`${name} has the task "${task}", which is not in promptTasks of "${program}" (${ids}) in src/data/materials.ts.`);
  }
  return { ...base, core: true, id: promptId(title), task, when, check, featured: f.featured === true };
}

function read(program: string): (UnitPrompt | CorePrompt)[] {
  const plan = MATERIALS[program];
  if (!plan) return [];
  const prompts = plan.units.flatMap((u) => {
    const source = sources[`../content/units/${program}/${u.slug}.mdx`];
    if (!source) return []; // planned unit without a page yet
    return readUnit(`${program}/${u.slug}`, source).map((f) => toPrompt(program, plan.promptTasks ?? [], u, f));
  });

  const core = prompts.filter((p): p is CorePrompt => p.core);
  const featured = core.filter((p) => p.featured);
  if (featured.length > MAX_FEATURED) {
    throw new Error(`Core prompts of "${program}": ${featured.length} are featured, at most ${MAX_FEATURED} can be (${featured.map((p) => p.title).join('; ')}).`);
  }
  const seen = new Map<string, CorePrompt>();
  for (const p of core) {
    const other = seen.get(p.id);
    if (other) {
      throw new Error(`Core prompts of "${program}": "${other.title}" (${other.unit}) and "${p.title}" (${p.unit}) get the same id "${p.id}". Rename one.`);
    }
    seen.set(p.id, p);
  }
  return prompts;
}

/* ---------- What pages use ---------- */

const cache = new Map<string, (UnitPrompt | CorePrompt)[]>();

/** Every prompt of a program, in unit order. Empty for a program without materials. */
export function getPrompts(program: string): (UnitPrompt | CorePrompt)[] {
  let prompts = cache.get(program);
  if (!prompts) cache.set(program, (prompts = read(program)));
  return prompts;
}

/** The core prompts by task, in the order of promptTasks; in a task the featured ones first. */
export function getCoreGroups(program: string): { task: PromptTask; prompts: CorePrompt[] }[] {
  const core = getPrompts(program).filter((p): p is CorePrompt => p.core);
  return (MATERIALS[program]?.promptTasks ?? [])
    .map((task) => {
      const own = core.filter((p) => p.task === task.id);
      return { task, prompts: [...own.filter((p) => p.featured), ...own.filter((p) => !p.featured)] };
    })
    .filter((g) => g.prompts.length > 0);
}

/** The core prompts of a program, in the order of the prompts page. */
export function getCorePrompts(program: string): CorePrompt[] {
  return getCoreGroups(program).flatMap((g) => g.prompts);
}
