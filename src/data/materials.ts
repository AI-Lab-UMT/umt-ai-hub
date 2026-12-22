/**
 * Learning materials plan, one entry per program that has materials.
 * The plan lists every unit, written or not; a unit page exists once its MDX file
 * is in src/content/units/<program>/<slug>.mdx. Unwritten units show as "Së shpejti".
 * The stages come from the program page (page.path.stages); each unit's `stage` is the id of
 * one of them, e.g. 'kontrolloni' (see src/lib/stages.ts). A wrong id fails the build.
 */
import type { IconName } from '../lib/icons';

export interface PlannedUnit {
  /** Two digits ("01", "02", …); "★" for the final task. */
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

/**
 * The overview's idea map: one idea at the centre (the hub) and one spoke per stage, saying
 * what the idea does in that stage. Each spoke links to its stage band on the same page.
 */
export interface IdeaMap {
  eyebrow: string;
  heading: string;
  intro: string;
  hub: string;
  /** One per stage, in order; `stage` is a stage id, `units` a range such as "Njësitë 01–04". */
  spokes: { stage: StageId; text: string; units: string }[];
}

/** A task on the prompts page ("Dua të…"); a core prompt names one by `id`. */
export interface PromptTask {
  id: string;
  name: string;
  icon: IconName;
  line: string;
}

/** The example on the prompts page that shows the parts of a good prompt. */
export interface PromptAnatomy {
  source: string;
  /** `accent` is the program's own colour; [fields] in `text` show as chips. */
  parts: { label: string; tone: 'sky' | 'accent' | 'navy' | 'green' | 'indigo'; text: string }[];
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
  /** The running example; `people` is how many invented people it follows (0: an office, no character). */
  example: { name: string; role: string; people: number; text: string };
  units: PlannedUnit[];
  /** The overview's resources section; not shown when empty. */
  resources?: Resource[];
  /** The idea map between "Çfarë krijoni" and the unit map; not shown when absent. */
  ideaMap?: IdeaMap;
  /** Tasks of the core prompts, in page order (the prompts are marked in the units). */
  promptTasks?: PromptTask[];
  promptAnatomy?: PromptAnatomy;
  /** Follows "… për punën e përditshme" in the lead of the prompts page, e.g. " në shkollë". */
  promptsContext?: string;
}

export const MATERIALS: Record<string, ProgramMaterials> = {
  'bazat-e-ai': {
    program: 'bazat-e-ai',
    lead: 'Gjashtë njësi dhe një detyrë përfundimtare. I përdorni gjatë trajnimit dhe i rihapni sa herë t’ju duhen në punë.',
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
      name: 'Zyra',
      role: 'Një kompani shpërndarjeje në Durrës',
      people: 0,
      text: 'Shembujt vijnë nga zyra e një kompanie shpërndarjeje në Durrës. Në çdo njësi ndjekim një detyrë të zakonshme të saj, nga një email i vështirë te raporti i muajit.',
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
      { icon: 'doc', tone: 'source', title: 'Rregullorja shembull', text: 'Dokument jo real për ushtrimet me dokumente.', href: '/materiale/bazat-e-ai/rregullorja-shembull/' },
      { icon: 'copy', tone: 'ai', title: 'Prompt-et kryesore', text: 'Prompt-et për punën e përditshme, sipas detyrës, gati për t’i kopjuar.', href: '/materiale/bazat-e-ai/prompte/' },
    ],
    promptTasks: [
      { id: 'shkruaj', name: 'Shkruani', icon: 'pen', line: 'Email-e, mesazhe dhe tekste më të qarta.' },
      { id: 'permblidh', name: 'Përmblidhni', icon: 'doc', line: 'Dokumente të gjata, në pak rreshta.' },
      { id: 'organizo', name: 'Organizoni', icon: 'layers', line: 'Tabela, plane dhe shënime nga teksti juaj.' },
      { id: 'kontrollo', name: 'Kontrolloni', icon: 'shield', line: 'Para se t’i besoni një përgjigjeje ose ta ndani.' },
    ],
    promptAnatomy: {
      source: 'Shembull nga njësia 03',
      parts: [
        { label: 'Konteksti', tone: 'sky', text: 'Punoj në shërbimin e klientëve të një kompanie shpërndarjeje në Durrës. Një dyqan që porosit çdo javë na shkruan se dërgesa e së martës erdhi me dy ditë vonesë, para fundjavës.' },
        { label: 'Detyra', tone: 'navy', text: 'Shkruaj një përgjigje që e kupton shqetësimin e tyre dhe u thotë qartë çfarë ndryshon.' },
        { label: 'Formati', tone: 'green', text: 'Deri në 100 fjalë, ton i thjeshtë, konkret dhe i sjellshëm, pa premtime që nuk i kam përmendur.' },
        { label: 'Shembulli', tone: 'indigo', text: 'Ja si u përgjigjemi zakonisht: «Faleminderit që na shkruat. E kemi parë çfarë ndodhi me porosinë tuaj. [...] Shërbimi i klientëve»' },
      ],
    },
  },
  'ai-per-mesuesit': {
    program: 'ai-per-mesuesit',
    lead: 'Dymbëdhjetë njësi dhe një detyrë përfundimtare, në dy ditë. Çdo njësi niset nga një detyrë e zakonshme e mësuesit dhe përfundon me material të gatshëm për klasën tuaj.',
    needs: 'Laptop, një mjet AI dhe një kapitull nga teksti juaj',
    unitNeeds: 'Laptop, një mjet AI dhe teksti juaj',
    makesHeading: 'Në fund të programit keni katër gjëra për klasën tuaj.',
    mapHeading: 'Planifikimi i pari, vlerësimi në fund.',
    makes: [
      { title: 'Prompt-e për planifikim', text: 'Plane mësimi, dokumente dhe mesazhe për prindërit', icon: 'pen', tone: 'ai' },
      { title: 'Një notebook për kapitullin tuaj', text: 'Me kuiz, prezantim dhe materiale për tri nivele', icon: 'book', tone: 'check' },
      { title: 'Rubrika dhe rregullat për AI', text: 'Kritere të qarta vlerësimi dhe rregulla për AI në klasën tuaj', icon: 'shield', tone: 'data' },
      { title: 'Një njësi mësimore e gatshme', text: 'Nga plani te rubrika, e kontrolluar nga ju', icon: 'school', tone: 'decision' },
    ],
    example: {
      name: 'Mësuesi',
      role: 'Mësues biologjie në gjimnaz',
      people: 1,
      text: 'Mësuesi jep biologji në klasat 10 dhe 11 në një gjimnaz në Elbasan dhe është kujdestar i klasës 10B. Në çdo njësi ndjekim një detyrë të tij, nga plani i një ore mësimi te rubrika e projektit të fundvitit.',
    },
    units: [
      { number: '01', slug: 'plani-i-ores-mesimore', title: 'Plani i një ore mësimi', idea: 'Nga rezultati i të nxënit te një skelet plani, sipas programit.', stage: 'planifikoni', minutes: 45 },
      { number: '02', slug: 'nga-njesia-te-viti', title: 'Nga njësia te viti', idea: 'AI harton strukturën, programi vendos orët.', stage: 'planifikoni', minutes: 50 },
      { number: '03', slug: 'dokumentet-e-shkolles', title: 'Dokumentet e shkollës', idea: 'Raporte dhe analiza më shpejt, me faktet tuaja.', stage: 'planifikoni', minutes: 50 },
      { number: '04', slug: 'komunikimi-me-prinderit', title: 'Komunikimi me prindërit dhe nxënësit', idea: 'Mesazhe të qarta dhe të qeta, pa të dhëna të nxënësve.', stage: 'planifikoni', minutes: 50 },
      { number: '05', slug: 'notebook-per-kapitullin', title: 'Një notebook për çdo kapitull', idea: 'AI që përgjigjet vetëm nga teksti juaj, me burim.', stage: 'krijoni', minutes: 50 },
      { number: '06', slug: 'kuize-dhe-kartela', title: 'Kuize dhe kartela nga teksti juaj', idea: 'I krijon AI, i zgjidhni ju para nxënësve.', stage: 'krijoni', minutes: 50 },
      { number: '07', slug: 'prezantime-video-harta', title: 'Prezantime, video dhe harta mendore', idea: 'Materiale pamore të shpejta, që kontrollohen me sy të hapur.', stage: 'krijoni', minutes: 50 },
      { number: '08', slug: 'nje-mesim-tri-nivele', title: 'Një mësim, tri nivele', idea: 'Material për çdo nxënës, pa e rishkruar mësimin.', stage: 'krijoni', minutes: 50 },
      { number: '09', slug: 'kontrolli-i-materialit', title: 'Kontrolli i materialit për klasën', idea: 'Fakte, gjuhë, paragjykime dhe moshë, para se të hyjë në klasë.', stage: 'kontrolloni', minutes: 50, key: true },
      { number: '10', slug: 'te-dhenat-e-nxenesve', title: 'Të dhënat e nxënësve', idea: 'Çfarë nuk hyn kurrë në një mjet AI, dhe pse.', stage: 'kontrolloni', minutes: 50 },
      { number: '11', slug: 'rubrika-dhe-komente', title: 'Rubrika dhe komente', idea: 'Vlerësoni ju të parët, pastaj krahasoni me AI.', stage: 'vleresoni', minutes: 50 },
      { number: '12', slug: 'detyrat-ne-kohen-e-ai', title: 'Detyrat dhe nxënësit në kohën e AI', idea: 'Detyra që AI nuk i bën dot vetë, dhe nxënës që dinë ta kontrollojnë.', stage: 'vleresoni', minutes: 50 },
      { number: '★', slug: 'detyra-perfundimtare', title: 'Detyra përfundimtare', idea: 'Një njësi mësimore e plotë për klasën tuaj, e kontrolluar nga ju.', stage: 'vleresoni', minutes: 90, final: true },
    ],
    resources: [
      { icon: 'book', tone: 'ai', title: 'Fjalorth', text: 'Termat e AI të shpjeguar thjesht, me një shembull për secilin.' },
      { icon: 'calendar', tone: 'done', title: 'Pas trajnimit', text: 'Tri detyra të vogla në dy javë, që AI të bëhet pjesë e punës në klasë.' },
      { icon: 'book', tone: 'source', title: 'Gemini Notebook, hap pas hapi', text: 'Udhëzues për njësitë 05 deri 08, me atë që duhet të shihni pas çdo hapi.', href: '/materiale/ai-per-mesuesit/gemini-notebook/' },
      { icon: 'copy', tone: 'ai', title: 'Prompt-et kryesore', text: 'Prompt-et për punën e përditshme, sipas detyrës, gati për t’i kopjuar.', href: '/materiale/ai-per-mesuesit/prompte/' },
    ],
    ideaMap: {
      eyebrow: 'Si lidhen njësitë',
      heading: 'Një fill i lidh të gjitha njësitë: rezultati i të nxënit.',
      intro: 'Çdo njësi e kthen rezultatin e të nxënit në një pjesë të punës suaj: planin, materialin, kontrollin dhe vlerësimin.',
      hub: 'Rezultati i të nxënit',
      spokes: [
        { stage: 'planifikoni', text: 'i jep drejtim planit', units: 'Njësitë 01–04' },
        { stage: 'krijoni', text: 'vendos çfarë materiali duhet', units: 'Njësitë 05–08' },
        { stage: 'kontrolloni', text: 'është masa e kontrollit', units: 'Njësitë 09–10' },
        { stage: 'vleresoni', text: 'është ajo që vlerësoni', units: 'Njësitë 11–12' },
      ],
    },
    promptsContext: ' në shkollë',
    promptTasks: [
      { id: 'planifiko', name: 'Planifikoni', icon: 'calendar', line: 'Plane për orën dhe kapitullin, brenda programit.' },
      { id: 'krijo', name: 'Krijoni materiale', icon: 'layers', line: 'Kuize, slajde dhe materiale nga teksti juaj.' },
      { id: 'kontrollo', name: 'Kontrolloni', icon: 'shield', line: 'Para se një material ose koment të dalë nga duart tuaja.' },
      { id: 'vlereso', name: 'Vlerësoni', icon: 'award', line: 'Rubrika dhe komente që i tregojnë nxënësit hapin e radhës.' },
      { id: 'komuniko', name: 'Komunikoni dhe raportoni', icon: 'chat', line: 'Mesazhe për prindërit dhe raporte për shkollën.' },
    ],
    promptAnatomy: {
      source: 'Shembull nga njësia 01',
      parts: [
        { label: 'Konteksti', tone: 'sky', text: 'Jap [lënda] në klasën [klasa]. Kam [numri] nxënës dhe këto mjete: [mjetet].' },
        { label: 'Detyra', tone: 'accent', text: 'Bëj një skelet plani për një orë mësimi për temën [tema].' },
        { label: 'Formati', tone: 'green', text: 'Format: tema, rezultatet e të nxënit, situata, ecuria e orës, vlerësimi.' },
        { label: 'Kufijtë', tone: 'indigo', text: 'Qëndro brenda programit. Nëse të mungon diçka, më pyet.' },
      ],
    },
  },
  'profesionet-e-zyres': {
    program: 'profesionet-e-zyres',
    lead: 'Nëntë njësi dhe një detyrë përfundimtare, në dy ditë. Çdo njësi niset nga një detyrë e zakonshme e zyrës dhe përfundon me diçka që e përdorni në punën tuaj.',
    needs: 'Laptop, llogaria e punës për mjetin AI të zyrës dhe dosja e ushtrimeve',
    unitNeeds: 'Laptop, Copilot ose një mjet tjetër AI, dhe dosja e ushtrimeve',
    makesHeading: 'Detyra që i bëni më shpejt, të kontrolluara.',
    mapHeading: 'Nga detyra e përsëritur, te koha e kursyer.',
    makes: [
      { title: 'Harta e javës suaj', text: 'Ku shkon koha dhe tri detyrat që i nisni me AI', icon: 'map', tone: 'ai' },
      { title: 'Prompt-e për zyrën', text: 'Tabela, përgjigje, shkresa, procesverbale dhe raporte', icon: 'pen', tone: 'check' },
      { title: 'Rregullat e zyrës për AI', text: 'Çfarë ndani, çfarë jo, dhe çfarë vendos vetëm një person', icon: 'lock', tone: 'data' },
      { title: 'Sa kohë kurseni', text: 'Një detyrë e vërtetë, me kohën para dhe pas', icon: 'chart', tone: 'decision' },
    ],
    example: {
      name: 'Zyra',
      role: 'Tre kolegë në një organizatë me rreth 150 punonjës',
      people: 3,
      text: 'Ndjekim tre kolegë në zyrat e një organizate me rreth 150 punonjës në Tiranë: specialisten e burimeve njerëzore, financierin dhe koordinatoren. Në çdo njësi, një detyrë e njërit prej tyre tregon idenë, dhe te «Në rolin tuaj» shihni si duket e njëjta gjë te dy të tjerët.',
    },
    units: [
      { number: '01', slug: 'ku-shkon-java-juaj', title: 'Ku shkon java juaj', idea: 'Sa kohë merr çdo detyrë, dhe cilat ia vlen t’i nisni me AI.', stage: 'hartezoni', minutes: 50 },
      { number: '02', slug: 'hapat-e-nje-detyre', title: 'Hapat e një detyre', idea: 'Një detyrë e përsëritur, e ndarë në hapa, me vendin ku ndihmon AI.', stage: 'hartezoni', minutes: 50 },
      { number: '03', slug: 'nga-dokumenti-te-tabela', title: 'Nga dokumenti te tabela', idea: 'Dhjetëra dokumente në një tabelë, pa boshllëqe të mbushura.', stage: 'perdorni', minutes: 50 },
      { number: '04', slug: 'pyetjet-qe-perseriten', title: 'Pyetjet që përsëriten', idea: 'Përgjigje për kolegët nga procedurat tuaja, me burim dhe me versionin e duhur.', stage: 'perdorni', minutes: 50 },
      { number: '05', slug: 'shkresa-dhe-email-zyrtare', title: 'Shkresa dhe email-e zyrtare', idea: 'Toni i organizatës, pa referenca jo të vërteta.', stage: 'perdorni', minutes: 50 },
      { number: '06', slug: 'nga-mbledhja-te-detyrat', title: 'Nga mbledhja te detyrat', idea: 'Procesverbal me vendime, përgjegjës dhe afate që u thanë vërtet.', stage: 'perdorni', minutes: 50 },
      { number: '07', slug: 'raporti-qe-perseritet', title: 'Raporti që përsëritet', idea: 'Numrat i llogarit tabela, komentin e shkruan AI.', stage: 'perdorni', minutes: 50 },
      { number: '08', slug: 'kontrolli-kundrejt-rregullave', title: 'Kontrolli kundrejt rregullave', idea: 'Çdo rregull me citim nga dokumenti, ose «nuk gjendet».', stage: 'kontrolloni', minutes: 50, key: true },
      { number: '09', slug: 'te-dhenat-dhe-vendimet', title: 'Të dhënat dhe vendimet për njerëz', idea: 'Çfarë nuk hyn kurrë në AI, dhe çfarë nuk vendos kurrë AI.', stage: 'kontrolloni', minutes: 50 },
      { number: '★', slug: 'detyra-perfundimtare', title: 'Detyra përfundimtare', idea: 'Një detyrë e vërtetë e punës suaj, me kohën para dhe pas.', stage: 'matni', minutes: 90, final: true },
    ],
    resources: [
      { icon: 'download', tone: 'source', title: 'Dosja e ushtrimeve', text: 'Të gjitha dokumentet në këtë dosje janë fiktive.', href: '/materiale/profesionet-e-zyres/dosja-e-ushtrimeve.zip' },
      { icon: 'copy', tone: 'ai', title: 'Prompt-et kryesore', text: 'Prompt-et për punën e përditshme, sipas detyrës, gati për t’i kopjuar.', href: '/materiale/profesionet-e-zyres/prompte/' },
    ],
    promptTasks: [
      { id: 'hartezo', name: 'Hartëzoni', icon: 'map', line: 'Ku shkon java juaj dhe cilat detyra ia vlen t’i nisni me AI.' },
      { id: 'nxirr', name: 'Nxirrni', icon: 'layers', line: 'Dhjetëra dokumente në një tabelë, pa boshllëqe të mbushura.' },
      { id: 'pergjigju', name: 'Përgjigjuni', icon: 'chat', line: 'Përgjigje për kolegët nga procedurat tuaja, me burim dhe me versionin e duhur.' },
      { id: 'shkruaj', name: 'Shkruani', icon: 'pen', line: 'Shkresa, procesverbale dhe email-e zyrtare.' },
      { id: 'raporto', name: 'Raportoni', icon: 'chart', line: 'Numrat i llogarit tabela, komentin e shkruan AI.' },
      { id: 'kontrollo', name: 'Kontrolloni', icon: 'shield', line: 'Para se t’i besoni një përgjigjeje ose ta ndani.' },
    ],
    promptAnatomy: {
      source: 'Shembull nga njësia 03',
      parts: [
        { label: 'Konteksti', tone: 'sky', text: 'Në skedarët e bashkëngjitur janë [çfarë dokumentesh].' },
        { label: 'Detyra', tone: 'accent', text: 'Bëj një tabelë me një rresht për çdo dokument,' },
        { label: 'Formati', tone: 'navy', text: 'me këto kolona: Skedari, [kolonat tuaja, me formatin].' },
        { label: 'Kufijtë', tone: 'indigo', text: 'Nëse një fushë nuk shkruhet në dokument, shëno MUNGON. Mos e plotëso me hamendje. Mos llogarit asgjë: kopjo vlerat ashtu siç janë.' },
      ],
    },
  },
};

/** The seven steps of the legacy unit model (Bazat e AI until it migrates to the tutorial model). */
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
