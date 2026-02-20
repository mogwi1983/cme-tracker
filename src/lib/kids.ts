export const KIDS = {
  anneliese: {
    name: 'Anneliese',
    age: 8,
    gender: 'F',
    birthday: 'March 26',
    emoji: '⚽',
    gradient: 'bg-gradient-anneliese',
    accentColor: 'rodriguez-coral',
  },
  harrison: {
    name: 'Harrison',
    age: 7,
    gender: 'M',
    birthday: 'September 21',
    emoji: '🎮',
    gradient: 'bg-gradient-harrison',
    accentColor: 'rodriguez-mint',
  },
  adelyn: {
    name: 'Adelyn',
    age: 5,
    gender: 'F',
    birthday: 'November 16',
    emoji: '🦋',
    gradient: 'bg-gradient-adelyn',
    accentColor: 'rodriguez-sunny',
  },
} as const

export type KidId = keyof typeof KIDS
