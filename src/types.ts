export type PageId = 'start' | 'wissen' | 'denken' | 'lernen' | 'profil';
export type ThemePreference = 'dark' | 'light' | 'system';
export type TextScale = 'normal' | 'large' | 'largest';
export type DifficultyPreference = 'adaptive' | 'easy' | 'balanced' | 'challenging';

export const AVATAR_OPTIONS = ['🧭', '🚀', '🦊', '🐬', '🦉', '🐼', '🦁', '🐢', '🦋', '🐙', '🌟', '🎨'] as const;

export interface UserProfile {
  schemaVersion: 3;
  age: number | null;
  difficultyPreference: DifficultyPreference;
  name: string;
  avatar: string;
  theme: ThemePreference;
  textScale: TextScale;
}

export const DEFAULT_PROFILE: UserProfile = {
  schemaVersion: 3,
  age: null,
  difficultyPreference: 'adaptive',
  name: '',
  avatar: '🧭',
  theme: 'dark',
  textScale: 'normal',
};

export const PAGE_META: Record<PageId, { label: string; title: string; description: string }> = {
  start: {
    label: 'Start',
    title: 'Dein Lernraum',
    description: 'Ein persönlicher Ort zum Entdecken, Verstehen und Weiterdenken.',
  },
  wissen: {
    label: 'Wissen',
    title: 'Wissenswelten',
    description: 'Entdecke Themen, erweitere dein Wissen und verstehe Zusammenhänge.',
  },
  denken: {
    label: 'Denken',
    title: 'Denkraum',
    description: 'Logik, Muster, Strategie und knifflige Herausforderungen.',
  },
  lernen: {
    label: 'Lernen',
    title: 'Lernakademie',
    description: 'Lernziele, Themen und Übungen – passend zu deinem Lernstand.',
  },
  profil: {
    label: 'Profil',
    title: 'Dein Profil',
    description: 'Persönliche Angaben und Einstellungen für diese Installation.',
  },
};
