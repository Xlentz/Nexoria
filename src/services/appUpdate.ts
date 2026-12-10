import { useSyncExternalStore } from 'react';

/**
 * Update-Suche (nach dem Vorbild von Hydra-Logic).
 *
 * Beim Build schreibt scripts/generate-sw.mjs eine version.json mit Version und Build. Der Build ist der Name
 * des Einstiegsskripts (z. B. index-AbC123), der sich bei jeder Codeänderung ändert. Die laufende App liest ihren
 * eigenen Build aus dem Skript-Tag und vergleicht ihn mit version.json auf dem Server.
 *
 * - Automatisch: beim Start, beim Zurückkehren in die App (höchstens alle 30 Minuten) und wenn das Netz
 *   wiederkommt. Ein gefundenes Update wird nur angezeigt; geladen wird es erst auf Knopfdruck, damit eine
 *   laufende Aufgabe nicht verloren geht.
 * - Von Hand: „Nach Updates suchen“ im Profil. Ein gefundenes Update wird sofort geladen.
 */

export const APP_VERSION: string = __APP_VERSION__;

export type RemoteVersion = { version: string; build: string };
export type UpdateStatus = 'idle' | 'checking' | 'current' | 'available' | 'updating' | 'offline' | 'error' | 'unsupported';
export type UpdateState = {
  status: UpdateStatus;
  remote: RemoteVersion | null;
  checkedAt: number | null;
  message: string;
  /** Nach einem erfolgreichen Update: neue Version, für die Bestätigung „Aktualisiert“. */
  updatedTo: string | null;
  /** Hinweis auf ein automatisch gefundenes Update wurde für diese Sitzung weggeklickt. */
  dismissed: boolean;
};

const ATTEMPT_KEY = 'nexoria.update.attempt';
const AUTO_INTERVAL_MS = 30 * 60 * 1000;
const AUTO_MIN_GAP_MS = 60 * 1000;

let state: UpdateState = { status: 'idle', remote: null, checkedAt: null, message: '', updatedTo: null, dismissed: false };
const listeners = new Set<() => void>();
let lastAutoCheck = 0;
let running: Promise<void> | null = null;

function setState(patch: Partial<UpdateState>) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useAppUpdate(): UpdateState {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

/** Build der laufenden App (Name des Einstiegsskripts) oder null in der Entwicklungsumgebung. */
export function getRunningBuild(): string | null {
  const scripts = Array.from(document.querySelectorAll<HTMLScriptElement>('script[type="module"][src]'));
  for (const script of scripts) {
    const match = script.getAttribute('src')?.match(/assets\/([^/?#]+)\.js(?:[?#].*)?$/);
    if (match) return match[1];
  }
  return null;
}

function isRemoteVersion(value: unknown): value is RemoteVersion {
  return typeof value === 'object' && value !== null &&
    typeof (value as RemoteVersion).version === 'string' && typeof (value as RemoteVersion).build === 'string' &&
    (value as RemoteVersion).build.length > 0;
}

function readAttempt(): { build: string; version: string; t: number } | null {
  try {
    const parsed: unknown = JSON.parse(window.sessionStorage.getItem(ATTEMPT_KEY) ?? 'null');
    if (typeof parsed === 'object' && parsed !== null && typeof (parsed as { build?: unknown }).build === 'string') {
      return parsed as { build: string; version: string; t: number };
    }
  } catch { /* sessionStorage nicht verfügbar */ }
  return null;
}

/**
 * Nach dem Neuladen: War ein Update angestoßen und läuft jetzt genau dieser Build, wird das bestätigt.
 * Einmal beim Start aufrufen.
 */
export function consumeUpdateNotice() {
  const attempt = readAttempt();
  if (!attempt) return;
  if (attempt.build === getRunningBuild()) {
    try { window.sessionStorage.removeItem(ATTEMPT_KEY); } catch { /* egal */ }
    setState({ updatedTo: attempt.version, status: 'current', checkedAt: Date.now(), remote: { version: attempt.version, build: attempt.build } });
  }
}

export function dismissUpdateNotice() {
  setState({ updatedTo: null });
}

export function dismissUpdateHint() {
  setState({ dismissed: true });
}

/** Sucht nach einer neuen Version. Bei manual=true wird ein gefundenes Update sofort geladen. */
export function checkForUpdate(manual: boolean): Promise<void> {
  if (running) return running;
  running = (async () => {
    const runningBuild = getRunningBuild();
    if (!runningBuild) {
      setState({ status: 'unsupported', message: 'In dieser Fassung (Entwicklungsumgebung) gibt es keine Update-Suche.' });
      return;
    }
    if (!navigator.onLine) {
      setState({ status: 'offline', message: 'Keine Verbindung. Nach Updates kann nur online gesucht werden.' });
      return;
    }
    setState({ status: 'checking', message: '' });
    try {
      const url = new URL('version.json', new URL(import.meta.env.BASE_URL, document.baseURI));
      url.searchParams.set('t', String(Date.now()));
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const remote: unknown = await response.json();
      if (!isRemoteVersion(remote)) throw new Error('version.json ist ungültig.');
      if (remote.build === runningBuild) {
        setState({ status: 'current', remote, checkedAt: Date.now(), message: '' });
        return;
      }
      setState({ status: 'available', remote, checkedAt: Date.now(), message: '' });
      if (manual) await applyUpdate();
    } catch {
      setState({
        status: navigator.onLine ? 'error' : 'offline', checkedAt: Date.now(),
        message: navigator.onLine ? 'Der Server war gerade nicht erreichbar. Bitte versuche es später noch einmal.' : 'Keine Verbindung. Nach Updates kann nur online gesucht werden.',
      });
    }
  })().finally(() => { running = null; });
  return running;
}

/** Lädt die gefundene neue Version: Service Worker aktualisieren, dann die Seite neu laden. */
export async function applyUpdate() {
  const remote = state.remote;
  if (!remote) return;
  const attempt = readAttempt();
  // Schutz gegen eine Neuladeschleife: Derselbe Build wurde gerade erst versucht und läuft immer noch nicht.
  if (attempt && attempt.build === remote.build && Date.now() - attempt.t < 60_000) {
    setState({ status: 'error', message: 'Das Update konnte nicht geladen werden. Schließe Nexoria einmal ganz und öffne es neu.' });
    return;
  }
  try {
    window.sessionStorage.setItem(ATTEMPT_KEY, JSON.stringify({ build: remote.build, version: remote.version, t: Date.now() }));
  } catch { /* ohne sessionStorage fehlt nur die Bestätigung nach dem Neuladen */ }
  setState({ status: 'updating', message: '' });
  try {
    const registration = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : undefined;
    if (registration) await Promise.race([registration.update(), new Promise((resolve) => window.setTimeout(resolve, 3000))]);
  } catch { /* Neuladen holt die neue Startseite auch ohne Service-Worker-Update */ }
  window.location.reload();
}

/** Automatische Suche starten. Gibt eine Aufräumfunktion zurück. */
export function startAutomaticUpdateChecks(): () => void {
  // Beim Öffnen, beim Zurückkehren in die App (auch vom Home-Bildschirm) und wenn das Netz
  // zurückkommt. Die Abfrage ist sehr klein; höchstens einmal pro Minute.
  const autoCheck = () => {
    if (document.visibilityState !== 'visible') return;
    if (Date.now() - lastAutoCheck < AUTO_MIN_GAP_MS) return;
    lastAutoCheck = Date.now();
    void checkForUpdate(false);
  };
  const onOnline = () => { lastAutoCheck = 0; autoCheck(); };
  const timer = window.setTimeout(autoCheck, 1500);
  const interval = window.setInterval(autoCheck, AUTO_INTERVAL_MS);
  document.addEventListener('visibilitychange', autoCheck);
  window.addEventListener('pageshow', autoCheck);
  window.addEventListener('online', onOnline);
  return () => {
    window.clearTimeout(timer);
    window.clearInterval(interval);
    document.removeEventListener('visibilitychange', autoCheck);
    window.removeEventListener('pageshow', autoCheck);
    window.removeEventListener('online', onOnline);
  };
}
