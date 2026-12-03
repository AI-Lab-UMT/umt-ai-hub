/**
 * Invented documents for the unit exercises. Each document is shown on its own page and
 * copied as plain text from the same data, so the two never drift apart.
 * Everything here is fiction: no real company, rule or date.
 */

export interface SampleTable {
  /** First column header, then one header per value column. */
  columns: [string, ...string[]];
  rows: [string, ...string[]][];
}

export interface SampleArticle {
  heading: string;
  /** Paragraphs, or numbered points when `numbered` is set. */
  paragraphs: string[];
  numbered?: boolean;
  table?: SampleTable;
}

export interface SampleDocument {
  title: string;
  subtitle: string;
  articles: SampleArticle[];
}

export const REGULLORJA: SampleDocument = {
  title: 'Rregullore e brendshme e punës',
  subtitle: 'Shoqëria e shpërndarjes, Durrës',
  articles: [
    {
      heading: 'Neni 1. Qëllimi',
      paragraphs: ['Kjo rregullore përcakton rregullat e brendshme të punës për të gjithë punonjësit e Shoqërisë.'],
    },
    {
      heading: 'Neni 2. Fusha e zbatimit',
      paragraphs: [
        'Rregullorja zbatohet për punonjësit me kontratë pune me kohë të plotë ose të pjesshme. Për praktikantët zbatohen vetëm nenet 4, 5 dhe 11.',
      ],
    },
    {
      heading: 'Neni 3. Orari i punës',
      paragraphs: [
        'Orari i punës është sipas tabelës më poshtë. Ndryshimet e orarit u njoftohen punonjësve me shkrim të paktën 7 ditë më parë.',
      ],
      table: {
        columns: ['Njësia', 'E hënë deri të premte', 'E shtunë'],
        rows: [
          ['Zyra qendrore', '08:30 deri 16:30', 'Pushim'],
          ['Magazina', '07:00 deri 15:00', '08:00 deri 12:00'],
          ['Shërbimi i klientëve', '08:00 deri 17:00', '09:00 deri 13:00'],
        ],
      },
    },
    {
      heading: 'Neni 4. Paraqitja në punë',
      paragraphs: [
        'Punonjësi regjistron hyrjen dhe daljen në sistemin e prezencës. Vonesa mbi 15 minuta i njoftohet përgjegjësit të drejtpërdrejtë.',
      ],
    },
    {
      heading: 'Neni 5. Mungesat',
      paragraphs: [
        'Mungesa për arsye shëndetësore justifikohet me raport mjekësor brenda 3 ditëve pune. Mungesat e tjera miratohen paraprakisht nga përgjegjësi i drejtpërdrejtë.',
      ],
    },
    {
      heading: 'Neni 6. Puna jashtë orarit',
      paragraphs: [
        'Puna jashtë orarit kryhet vetëm me miratim me shkrim të përgjegjësit. Ajo kompensohet me pagesë ose me pushim, sipas marrëveshjes me punonjësin.',
      ],
    },
    {
      heading: 'Neni 7. Pajisjet e punës',
      paragraphs: ['Laptopët dhe telefonat e Shoqërisë përdoren vetëm për punë. Humbja ose dëmtimi i tyre njoftohet brenda 24 orëve.'],
    },
    {
      heading: 'Neni 8. Konfidencialiteti',
      paragraphs: [
        'Punonjësi nuk ndan me palë të treta të dhëna të klientëve, çmime ose kontrata të Shoqërisë, as gjatë punës, as pas largimit nga puna.',
      ],
    },
    {
      heading: 'Neni 9. Përdorimi i mjeteve të AI',
      paragraphs: [
        'Mjetet e AI mund të përdoren për hartimin dhe rishkrimin e teksteve. Nuk lejohet ngjitja në këto mjete e të dhënave personale të klientëve ose të punonjësve.',
      ],
    },
    {
      heading: 'Neni 10. Trajnimet',
      paragraphs: [
        'Shoqëria organizon të paktën dy trajnime në vit për çdo punonjës. Pjesëmarrja në trajnimet e detyrueshme llogaritet si kohë pune.',
      ],
    },
    {
      heading: 'Neni 11. Sjellja në punë',
      paragraphs: [
        'Punonjësit sillen me respekt ndaj kolegëve dhe klientëve. Ankesat për sjelljen i drejtohen përgjegjësit ose burimeve njerëzore.',
      ],
    },
    {
      heading: 'Neni 12. Leja vjetore',
      numbered: true,
      paragraphs: [
        'Punonjësi ka të drejtë për leje vjetore të paguar, sipas kontratës së punës.',
        'Kërkesa për leje vjetore dorëzohet me shkrim te përgjegjësi i drejtpërdrejtë të paktën 10 ditë para datës së fillimit.',
        'Në raste urgjente, kërkesa mund të bëhet edhe 3 ditë më parë, me miratimin e drejtorit.',
      ],
    },
    {
      heading: 'Neni 13. Hyrja në fuqi',
      paragraphs: ['Kjo rregullore hyn në fuqi më 1 shtator 2026 dhe shfuqizon rregulloren e mëparshme.'],
    },
  ],
};

const lowerFirst = (text: string) => text.charAt(0).toLocaleLowerCase('sq') + text.slice(1);

/**
 * The document as plain text, for the copy button: title, subtitle, then every article
 * heading with its text, one blank line between articles. Numbered points keep their
 * numbers; each table row becomes one line, for example
 * "Zyra qendrore: e hënë deri të premte 08:30 deri 16:30; e shtunë pushim".
 */
export function documentText(doc: SampleDocument): string {
  const articles = doc.articles.map((a) => {
    const lines = [a.heading, ...a.paragraphs.map((p, i) => (a.numbered ? `${i + 1}. ${p}` : p))];
    if (a.table) {
      const [, ...headers] = a.table.columns;
      for (const [name, ...values] of a.table.rows) {
        lines.push(`${name}: ${values.map((v, i) => `${lowerFirst(headers[i])} ${lowerFirst(v)}`).join('; ')}`);
      }
    }
    return lines.join('\n');
  });
  return [`${doc.title}\n${doc.subtitle}`, ...articles].join('\n\n');
}
