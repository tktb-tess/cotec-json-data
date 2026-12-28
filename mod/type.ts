const moyunes = [
  'INT',
  'ART',
  'EXP',
  'PHI',
  'HYP',
  'NAT',
  'REA',
  'IMG',
  'CIN',
  'CDE',
  'GEN',
  'SPE',
  'SON',
  'LIT',
  'KIN',
  'SER',
  'JOK',
  'PAV',
  'AAV',
  'PWL',
  'AWL',
  'TOL',
  'PRI',
  'PUB',
  'FIX',
] as const;

type MoyuneClass = (typeof moyunes)[number];

const MoyuneClass = {
  test: (str: unknown): str is MoyuneClass => {
    return (moyunes as readonly unknown[]).includes(str);
  },
};

export { MoyuneClass };

export interface CotecMetadata {
  datasize: [number, number];
  title: string;
  author: string[];
  createdDate: string;
  lastUpdate: string;
  jsonLastUpdate: string;
  license: { name: string; content: string };
  advanced: number;
  label: string[];
  type: string[];
}

export interface CotecContent {
  id: string;
  messier?: unknown;
  name: string[];
  kanji: string[];
  desc: string[];
  creator: string[];
  period?: string | undefined;
  site?: { name?: string | undefined; url: string }[];
  twitter?: string[] | undefined;
  dict?: string[] | undefined;
  grammar?: string[] | undefined;
  world?: string[] | undefined;
  category?: { name: string; content?: string | undefined }[];
  moyune?: MoyuneClass[];
  clav3?:
    | {
        dialect: string;
        language: string;
        family: string;
        creator: string;
      }
    | undefined;
  part?: string | undefined;
  example?: string[] | undefined;
  script?: string[] | undefined;
}

export interface Cotec {
  metadata: CotecMetadata;
  contents: CotecContent[];
}

export type Mode = 'dry' | 'preserve-old';
