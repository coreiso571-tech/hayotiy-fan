export type SubjectId = 'math' | 'physics' | 'english' | 'cs' | 'astronomy';

export type MainSection = 'learn' | 'practice' | 'ai-chat';

export interface ProgressState {
  xp: number;
  solvedProblemIds: string[];
  aiProblemsSolved: number;
}

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  labTitle: string;
  shortSubtitle: string;
  accentHex: string;
  accentKey: 'indigo' | 'cyan' | 'amber' | 'emerald' | 'purple';
}

export const SUBJECTS_META: SubjectMeta[] = [
  {
    id: 'math',
    name: 'Matematika',
    labTitle: "Murakkab foiz va Jamg'arma",
    shortSubtitle:
      "Oddiy va murakkab foiz o'sishini jonli Recharts grafigida solishtiring hamda moliyaviy qarorlar qabul qiling.",
    accentHex: '#6366F1',
    accentKey: 'indigo',
  },
  {
    id: 'physics',
    name: 'Fizika',
    labTitle: "Avtomobilning tormoz yo'li",
    shortSubtitle:
      "Tezlik va yo'l holati (quruq, ho'l, muzlama) bo'yicha to'xtash masofasini jonli chizig'ida sinab ko'ring.",
    accentHex: '#06B6D4',
    accentKey: 'cyan',
  },
  {
    id: 'english',
    name: 'Ingliz tili',
    labTitle: 'Real dialoglar va Talaffuz',
    shortSubtitle:
      "Aeroportda, IT-suhbatda va kafedagi jonli dialoglar, grammatik izoh hamda ovozli talaffuz mashqi.",
    accentHex: '#F59E0B',
    accentKey: 'amber',
  },
  {
    id: 'cs',
    name: 'Informatika',
    labTitle: 'Parol xavfsizligi va Ikkilik kod',
    shortSubtitle:
      "Xakerlar parolni qancha vaqtda buzishini hisoblang va matnni jonli 0 hamda 1 baytlarda ko'ring.",
    accentHex: '#10B981',
    accentKey: 'emerald',
  },
  {
    id: 'astronomy',
    name: 'Astronomiya',
    labTitle: 'Kosmosdagi vazn va yosh',
    shortSubtitle:
      "Oy, Mars, Yupiter, Saturn va Veneradagi vazningiz, yoshingiz hamda yorug'lik tezligini hisoblang.",
    accentHex: '#A855F7',
    accentKey: 'purple',
  },
];

export function formatUzNumber(value: number, fractionDigits = 0): string {
  const fixed = value.toFixed(fractionDigits);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return decPart !== undefined ? `${formattedInt},${decPart}` : formattedInt;
}
