/**
 * The six steps of the home page's Metoda section and the preview of each one, from Bazat e AI
 * unit 03 "Prompt-i i mirë" (the cards are shortened versions of its figures).
 * Order and names follow the unit spine in docs/curriculum/shablloni-i-njesise.md.
 * Drawn by src/components/home/Method.astro and MethodCard.astro.
 */
import type { IconName } from '../lib/icons';

/** The small card on the right of the preview, one kind per step. */
export type MethodCard =
  /** `highlight` is the part of the answer to mark as wrong. */
  | { kind: 'chat'; title: string; question: string; answer: string; highlight: string; note: string }
  | { kind: 'layers'; title: string; rows: { label: string; text: string }[] }
  /** The lines are numbered in order; the legend names the numbers. */
  | { kind: 'prompt'; title: string; lines: string[]; legend: string }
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
  label: 'Njësia 03 · Bazat e AI',
  href: '/materiale/bazat-e-ai/prompt-i-i-mire/',
};

export const METHOD_STEPS: MethodStep[] = [
  {
    title: 'Situata',
    text: 'Një detyrë e vërtetë pune, ku AI ndihmon ose gabon.',
    icon: 'briefcase',
    preview: {
      title: 'Një kërkesë e shkurtër, një njoftim që nuk vlen.',
      text: 'Elira duhet t’u njoftojë klientëve se për disa ditë nuk do të ketë dërgesa. I shkruan AI-t një rresht të shkurtër dhe merr një njoftim të rregullt, por me data jo të vërteta.',
      card: {
        kind: 'chat',
        title: 'Biseda',
        question: 'Shkruaj një njoftim për klientët për festat.',
        answer: 'Të nderuar klientë, me rastin e festave të fundvitit, ju urojmë gëzim dhe mbarësi! Ju njoftojmë se zyrat tona do të jenë të mbyllura nga 24 dhjetori deri më 1 janar. Faleminderit për besimin tuaj gjatë gjithë vitit dhe ju presim me kënaqësi në vitin e ri!',
        highlight: 'nga 24 dhjetori deri më 1 janar',
        note: 'Datat nuk ishin të vërteta dhe për porositë nuk thoshte asgjë.',
      },
    },
  },
  {
    title: 'Pse ndodh',
    text: 'Shpjegimi i thjeshtë i asaj që ndodh, me një figurë.',
    icon: 'bulb',
    preview: {
      title: 'Katër gjëra që i duhen çdo kolegu të ri.',
      text: 'Kur i mungon një fakt, AI shkruan atë që ka më shumë gjasa të vijë. Një rresht i shkurtër i lë boshllëqe kudo, dhe AI i mbush të gjitha.',
      card: {
        kind: 'layers',
        title: 'Figura 2 · Çdo pjesë mbyll një boshllëk',
        rows: [
          { label: 'Kontekst', text: 'E di për kë shkruan. Datat i sajon ende, sepse nuk ia keni dhënë.' },
          { label: 'Detyrë', text: 'Ka faktet e sakta. Por është e gjatë dhe me ton kartoline.' },
          { label: 'Format', text: 'Gjatësia dhe toni janë ato që duhen.' },
          { label: 'Shembull', text: 'Tingëllon si kompania e Elirës, sepse pa si shkruan ajo.' },
        ],
      },
    },
  },
  {
    title: 'Shembull i plotë',
    text: 'Një prompt dhe një përgjigje e plotë, të shpjeguara rresht pas rreshti.',
    icon: 'screen',
    preview: {
      title: 'Një email i vështirë, me të katër pjesët.',
      text: 'Një dyqan i mërzitur shkruan se dërgesa e së martës erdhi me dy ditë vonesë. Elira e shkruan prompt-in me të katër pjesët që në fillim.',
      card: {
        kind: 'prompt',
        title: 'Prompt-i, me shënime',
        lines: [
          'Punoj në shërbimin e klientëve të një kompanie shpërndarjeje në Durrës. Një dyqan që porosit çdo javë na shkruan se dërgesa e së martës erdhi me dy ditë vonesë.',
          'Shkruaj një përgjigje që e kupton shqetësimin e tyre dhe u thotë qartë çfarë ndryshon.',
          'Deri në 100 fjalë, ton i thjeshtë, konkret dhe i sjellshëm, pa premtime që nuk i kam përmendur.',
          'Ja si u përgjigjemi zakonisht: «Faleminderit që na shkruat. E kemi parë çfarë ndodhi me porosinë tuaj. […]»',
        ],
        legend: '1 Konteksti · 2 Detyra · 3 Formati · 4 Shembulli',
      },
    },
  },
  {
    title: 'Provojeni',
    text: 'E njëjta gjë, me punën tuaj.',
    icon: 'pen',
    preview: {
      title: 'Nga një rresht në një prompt të plotë.',
      text: 'Tani me një detyrë tuajën. Ju duhen dhjetë minuta.',
      card: {
        kind: 'steps',
        title: 'Me detyrën tuaj',
        time: '10 minuta',
        steps: [
          'Zgjidhni një detyrë të zakonshme nga puna juaj.',
          'Shkruajeni në një rresht dhe shikoni përgjigjen.',
          'Rishkruajeni me kontekst, detyrë, format dhe një shembull.',
          'Krahasoni dy përgjigjet dhe mbani prompt-in më të mirë.',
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
      title: 'Çfarë mori AI nga shembulli.',
      text: 'Me një prompt të mirë, gabimet janë më të pakta dhe më të vështira për t’u parë. Këto katër pyetje i bëni për çdo përgjigje.',
      card: {
        kind: 'checklist',
        title: 'Para se ta përdorni përgjigjen',
        items: [
          { text: 'A erdhën data, emra ose shifra nga shembulli?', done: true },
          { text: 'A i ndoqi të gjitha udhëzimet?', done: true },
          { text: 'A shtoi fakte që nuk ia dhatë?', done: false },
          { text: 'A mungon diçka që e prisnit?', done: false },
        ],
      },
    },
  },
  {
    title: 'Merrni me vete',
    text: 'Rregulli, prompt-et dhe karta që ju duhen pas trajnimit.',
    icon: 'bookmark',
    preview: {
      title: 'Çfarë mbani nga kjo njësi.',
      text: 'Një rregull për t’u kujtuar, prompt-i për ta kopjuar dhe karta për ta pasur pranë.',
      card: {
        kind: 'takeaways',
        rule: { label: 'Rregulli', text: 'Shkruajeni si për një koleg të ri.' },
        cards: [
          { icon: 'copy', text: 'Përgjigje për një email të vështirë' },
          { icon: 'shield', text: 'Karta: katër pyetje' },
        ],
      },
    },
  },
];
