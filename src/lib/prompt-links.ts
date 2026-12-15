/**
 * Small helpers for the core prompts that don't need to read the units (that is prompts.ts):
 * ids, links to the prompts page, and the [fields] inside a prompt.
 */
import { stageId } from './stages';
import { url } from './url';

/** The id of a core prompt: "Modeli · Kuiz nga kapitulli" -> "kuiz-nga-kapitulli". */
export const promptId = (title: string): string => stageId(title.replace(/^Modeli · /, ''));

/** The prompts page of a program, or one prompt's card on it. */
export const promptsHref = (program: string, id?: string): string =>
  url(`/materiale/${program}/prompte/${id ? `#${id}` : ''}`);

/** The program of a materials page, from its address: /materiale/<program>/… */
export const programOfPath = (pathname: string): string | undefined =>
  pathname.match(/\/materiale\/([^/]+)\//)?.[1];

/** Splits a text at its [fields]; "[...]" is an omission in a quote, not a field. */
export const splitFields = (text: string): { text: string; field: boolean }[] =>
  text
    .split(/(\[(?!\.\.\.\])[^\]]*\])/)
    .map((part, i) => ({ text: part, field: i % 2 === 1 }))
    .filter((part) => part.text !== '');
