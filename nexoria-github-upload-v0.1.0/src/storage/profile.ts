import { AVATAR_OPTIONS, DEFAULT_PROFILE, type UserProfile } from '../types';

const PROFILE_KEY = 'nexoria.profile.v1';

function isTheme(value: unknown): value is UserProfile['theme'] {
  return value === 'dark' || value === 'light' || value === 'system';
}

function isTextScale(value: unknown): value is UserProfile['textScale'] {
  return value === 'normal' || value === 'large' || value === 'largest';
}

export function loadProfile(): UserProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PROFILE;
    const value = parsed as Record<string, unknown>;

    return {
      schemaVersion: 1,
      name: typeof value.name === 'string' ? value.name.slice(0, 24) : '',
      avatar: typeof value.avatar === 'string' && (AVATAR_OPTIONS as readonly string[]).includes(value.avatar) ? value.avatar : DEFAULT_PROFILE.avatar,
      theme: isTheme(value.theme) ? value.theme : DEFAULT_PROFILE.theme,
      textScale: isTextScale(value.textScale) ? value.textScale : DEFAULT_PROFILE.textScale,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: UserProfile): boolean {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    return true;
  } catch {
    return false;
  }
}
