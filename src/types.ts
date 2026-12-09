export type PageId = 'start' | 'wissen' | 'denken' | 'lernen' | 'profil';
export type ThemePreference = 'dark' | 'light' | 'system';
export type TextScale = 'normal' | 'large' | 'largest';
export type DifficultyPreference = 'easy' | 'medium' | 'hard';

export const AVATAR_OPTIONS = ['🧭', '🚀', '🦊', '🐬', '🦉', '🐼', '🦁', '🐢', '🦋', '🐙', '🌟', '🎨'] as const;

export interface UserProfile {
  schemaVersion: 4;
  difficultyPreference: DifficultyPreference;
  name: string;
  avatar: string;
  theme: ThemePreference;
  textScale: TextScale;
}

export const DEFAULT_PROFILE: UserProfile = {
  schemaVersion: 4,
  difficultyPreference: 'medium',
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
    description: 'Schulische Lernthemen – eigene Lernbereiche, die schrittweise ergänzt werden.',
  },
  profil: {
    label: 'Profil',
    title: 'Dein Profil',
    description: 'Persönliche Angaben und Einstellungen für diese Installation.',
  },
};
