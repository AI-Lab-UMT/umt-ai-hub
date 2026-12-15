/**
 * The six steps of the home page's Metoda section and the preview of each one, from AI për
 * Mësuesit unit 01 "Plani i një ore mësimi" (the cards are shortened versions of its figures).
 * Order and names follow the unit spine in docs/curriculum/shablloni-i-njesise.md.
 * Drawn by src/components/home/Method.astro and MethodCard.astro.
 */
import type { IconName } from '../lib/icons';

/** The small card on the right of the preview, one kind per step. */
export type MethodCard =
  | { kind: 'plan'; title: string; rows: { label: string; text: string; wrong?: boolean }[] }
  | { kind: 'routes'; title: string; routes: { from: string; to: string; good: boolean }[] }
  | { kind: 'prompt'; title: string; lines: { marker?: number; text: string }[] }
  | { kind: 'steps'; title: string; time: string; steps: string[] }
  | { kind: 'checklist'; title: string; items: { text: string; done: boolean }[] }
  | { kind: 'takeaways'; rule: { label: string; text: string }; cards: { icon: IconName; text: string }[] };

export interface MethodStep {
  title: string;
  text: string;
  icon: IconName;
  /** The key step, with the tag "Hapi më i rëndësishëm". */
  key?: boolean;
  preview: { title: string; text: string; card: MethodCard };
}

/** The unit the previews come from. */
export const PREVIEW_UNIT = {
  label: 'Njësia 01 · AI për Mësuesit',
  href: '/materiale/ai-per-mesuesit/plani-i-ores-mesimore/',
};

export const METHOD_STEPS: MethodStep[] = [
  {
    title: 'Situata',
    text: 'Një detyrë e vërtetë pune, ku AI ndihmon ose gabon.',
    icon: 'briefcase',
    preview: {
      title: 'Një plan i plotë, për një klasë të çfarëdoshme.',
      text: 'Mësuesi i kërkon AI-t një plan për qelizën. Pas njëzet sekondash e ka, të plotë dhe të rregullt. Por mitoza nuk është temë e kësaj ore.',
      card: {
        kind: 'plan',
        title: 'Plani i AI',
        rows: [
          { label: 'Rezultati', text: 'Nxënësi njeh qelizën dhe ndarjen e saj.' },
          { label: 'Hyrja', text: 'Video 5 minuta për qelizën.' },
          { label: 'Zhvillimi', text: 'Organelet; mitoza dhe mejoza.', wrong: true },
          { label: 'Punë praktike', text: 'Çdo nxënës me mikroskop.' },
          { label: 'Detyrë shtëpie', text: 'Skicë e qelizës.' },
        ],
      },
    },
  },
  {
    title: 'Pse ndodh',
    text: 'Shpjegimi i thjeshtë i asaj që ndodh, me një figurë.',
    icon: 'bulb',
    preview: {
      title: 'AI shkruan planin më të zakonshëm, jo planin tuaj.',
      text: 'AI parashikon tekstin më të mundshëm. Programin tuaj nuk e di, prandaj sjell atë që zakonisht vjen bashkë me qelizën.',
      card: {
        kind: 'routes',
        title: 'Figura 2 · E njëjta kërkesë, dy rrugë',
        routes: [
          { from: '«Bëj një plan për qelizën, klasa 10.»', to: 'plani më i zakonshëm', good: false },
          { from: '+ rezultati, programi dhe klasa juaj', to: 'plani juaj', good: true },
        ],
      },
    },
  },
  {
    title: 'Shembull i plotë',
    text: 'Një prompt dhe një përgjigje e plotë, të shpjeguara rresht pas rreshti.',
    icon: 'screen',
    preview: {
      title: 'I njëjti plan, me tri gjërat e mësuesit.',
      text: 'Rezultati, programi dhe klasa. Shënimet tregojnë çfarë bën secila pjesë e prompt-it.',
      card: {
        kind: 'prompt',
        title: 'Prompt-i, me shënime',
        lines: [
          { marker: 1, text: 'Jap biologji në klasën 10B. Kam 28 nxënës dhe në laborator 2 mikroskopë.' },
          { text: 'Bëj një skelet plani për një orë mësimi për temën «Struktura e qelizës».' },
          { marker: 2, text: 'Rezultatet e të nxënit: nxënësi përshkruan funksionin e organeleve…' },
          { marker: 3, text: 'Tema që vijon është ndarja e qelizës, mos e përfshi.' },
        ],
      },
    },
  },
  {
    title: 'Provojeni',
    text: 'E njëjta gjë, me punën tuaj.',
    icon: 'pen',
    preview: {
      title: 'Skeleti për orën tuaj të radhës.',
      text: 'Tani me orën tuaj. Ju duhen dhjetë minuta dhe programi i lëndës.',
      card: {
        kind: 'steps',
        title: 'Me orën tuaj',
        time: '10 minuta',
        steps: [
          'Zgjidhni një orë që do ta jepni këtë javë.',
          'Shkruani rezultatin me një folje që shihet.',
          'Kopjoni rreshtat e temës nga programi.',
          'Plotësoni kllapat dhe dërgojeni te AI.',
        ],
      },
    },
  },
  {
    title: 'Kontrolloni',
    text: 'Gjeni çfarë nuk shkon, para se ta përdorni.',
    icon: 'shield',
    key: true,
    preview: {
      title: 'Katër pyetje para se të hyni në klasë.',
      text: 'Çdo skelet duhet kontrolluar, sado i mirë të duket. Këto katër pyetje nxjerrin problemet që nuk duken në leximin e parë.',
      card: {
        kind: 'checklist',
        title: 'Para se ta përdorni planin',
        items: [
          { text: 'Rezultati i të nxënit: a shihet?', done: true },
          { text: 'Programi: a qëndron brenda temës?', done: true },
          { text: 'Klasa: a bëhet me nxënësit dhe mjetet tuaja?', done: false },
          { text: 'Pyetjet: a kontrollojnë rezultatin?', done: false },
        ],
      },
    },
  },
  {
    title: 'Merrni me vete',
    text: 'Rregulli, prompt-et dhe karta që ju duhen të nesërmen.',
    icon: 'bookmark',
    preview: {
      title: 'Çfarë mbani nga kjo njësi.',
      text: 'Një rregull për t’u kujtuar, prompt-i për ta kopjuar dhe karta për ta pasur pranë.',
      card: {
        kind: 'takeaways',
        rule: { label: 'Rregulli', text: 'Nisni nga rezultati i të nxënit. Krahasoni me programin.' },
        cards: [
          { icon: 'copy', text: 'Skelet për një orë mësimi' },
          { icon: 'shield', text: 'Karta: katër pyetje' },
        ],
      },
    },
  },
];
