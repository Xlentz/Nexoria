/**
 * „Installation“ auf dem Home-Bildschirm: erkennt Gerät und Browser und merkt sich
 * das Installationsangebot von Chrome/Edge (beforeinstallprompt), damit die App
 * einen eigenen Knopf „Jetzt installieren“ zeigen kann.
 */
export type InstallPlatform = 'installed' | 'ios' | 'android' | 'desktop';

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

let deferredPrompt: InstallPromptEvent | null = null;
let installedNow = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    // Das kleine Browser-Banner unterdrücken; die App bietet die Installation selbst an.
    event.preventDefault();
    deferredPrompt = event as InstallPromptEvent;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    installedNow = true;
    notify();
  });
}

export function isRunningInstalled(): boolean {
  if (typeof window === 'undefined') return false;
  const standalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return installedNow || standalone || window.matchMedia?.('(display-mode: standalone)').matches === true;
}

export function detectInstallPlatform(): InstallPlatform {
  if (isRunningInstalled()) return 'installed';
  const ua = navigator.userAgent;
  // iPadOS meldet sich als Mac; erkennbar am Touchscreen.
  if (/iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export function canPromptInstall(): boolean {
  return deferredPrompt !== null;
}

export async function promptInstall(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  const event = deferredPrompt;
  if (!event) return 'unavailable';
  deferredPrompt = null;
  await event.prompt();
  const { outcome } = await event.userChoice;
  notify();
  return outcome;
}

export function subscribeInstall(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export const INSTALL_STEPS: Record<Exclude<InstallPlatform, 'installed'>, { title: string; steps: string[] }> = {
  ios: {
    title: 'iPhone und iPad',
    steps: [
      'Öffne Nexoria in Safari.',
      'Tippe auf das Teilen-Symbol (Quadrat mit Pfeil nach oben). Siehst du es nicht, tippe zuerst auf „…“.',
      'Wähle „Zum Home-Bildschirm“. Eventuell musst du dafür in der Liste nach unten wischen.',
      'Tippe auf „Hinzufügen“. Nexoria erscheint jetzt als Symbol auf deinem Home-Bildschirm.',
    ],
  },
  android: {
    title: 'Android',
    steps: [
      'Öffne Nexoria in Chrome.',
      'Tippe oben rechts auf das Menü (drei Punkte).',
      'Wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“.',
      'Bestätige mit „Installieren“. Nexoria erscheint bei deinen Apps.',
    ],
  },
  desktop: {
    title: 'Computer (Chrome oder Edge)',
    steps: [
      'Öffne Nexoria in Chrome oder Edge.',
      'Klicke rechts in der Adressleiste auf das Symbol „Installieren“ (Bildschirm mit Pfeil).',
      'Bestätige mit „Installieren“. Nexoria öffnet sich danach in einem eigenen Fenster.',
    ],
  },
};
