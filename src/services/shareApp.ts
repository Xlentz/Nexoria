/**
 * Link zur App teilen: über das Teilen-Menü des Geräts (iPhone, Android) oder,
 * wo es das nicht gibt, durch Kopieren in die Zwischenablage.
 */
export const SHARE_TITLE = 'Nexoria';
export const SHARE_TEXT = 'Nexoria – Wissen entdecken, Denken trainieren und für die Schule lernen. Kostenlos und ohne Anmeldung.';

export type ShareOutcome = 'shared' | 'cancelled' | 'copied' | 'failed';

/** Startadresse der App, ohne Unterseite, Parameter oder Hash. */
export function getAppUrl(): string {
  return new URL(import.meta.env.BASE_URL, window.location.origin).href;
}

export function canUseShareSheet(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

export async function copyAppLink(): Promise<ShareOutcome> {
  const url = getAppUrl();
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      return 'copied';
    }
  } catch {
    /* weiter mit dem Ausweg unten */
  }
  try {
    const field = document.createElement('textarea');
    field.value = url;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    return ok ? 'copied' : 'failed';
  } catch {
    return 'failed';
  }
}

export async function shareApp(): Promise<ShareOutcome> {
  if (canUseShareSheet()) {
    try {
      await navigator.share({ title: SHARE_TITLE, text: SHARE_TEXT, url: getAppUrl() });
      return 'shared';
    } catch (error) {
      // Abbrechen im Teilen-Menü ist kein Fehler.
      if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    }
  }
  return copyAppLink();
}

export function shareMessage(outcome: ShareOutcome): string {
  switch (outcome) {
    case 'copied': return 'Link kopiert. Du kannst ihn jetzt in eine Nachricht einfügen.';
    case 'shared': return 'Danke fürs Teilen!';
    case 'failed': return 'Kopieren hat nicht geklappt. Markiere den Link oben und kopiere ihn selbst.';
    default: return '';
  }
}
