export interface Player {
  id: string;
  name: string;
  shortName: string;
  avatar: string;
  accent: string;
  ringClass: string;
  badge: string;
  active: boolean;
  isBirthday?: boolean;
}

export const INITIAL_PLAYERS: Player[] = [
  {
    id: 'karol',
    name: 'Karol',
    shortName: 'Karol',
    avatar: './avatars/karol.jpg',
    accent: '#38bdf8',
    ringClass: 'ring-sky-400',
    badge: 'Kapitan',
    active: true,
  },
  {
    id: 'ania',
    name: 'Ania',
    shortName: 'Ania',
    avatar: './avatars/ania.jpg',
    accent: '#22d3ee',
    ringClass: 'ring-cyan-400',
    badge: 'Błękitna Fala',
    active: true,
  },
  {
    id: 'michal',
    name: 'Michał',
    shortName: 'Michał',
    avatar: './avatars/michal.jpg',
    accent: '#4ade80',
    ringClass: 'ring-emerald-400',
    badge: 'Gracz Pro',
    active: true,
  },
  {
    id: 'kuba',
    name: 'Kuba (Kotulcia)',
    shortName: 'Kotulcia',
    avatar: './avatars/kuba.jpg',
    accent: '#60a5fa',
    ringClass: 'ring-blue-400',
    badge: 'Kotulcia 🐱',
    active: true,
    isBirthday: true,
  },
  {
    id: 'maciej',
    name: 'Dziadek Maciej',
    shortName: 'Dziadek',
    avatar: './avatars/maciej.jpg',
    accent: '#fbbf24',
    ringClass: 'ring-amber-400',
    badge: 'Mistrz Słowa',
    active: true,
  },
  {
    id: 'jola',
    name: 'Babcia Jola',
    shortName: 'Babcia',
    avatar: './avatars/jola.jpg',
    accent: '#f472b6',
    ringClass: 'ring-pink-400',
    badge: 'Królowa Balu',
    active: true,
  },
];
