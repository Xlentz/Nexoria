import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { canUseShareSheet, copyAppLink, getAppUrl, shareApp, shareMessage, type ShareOutcome } from '../services/shareApp';
import { canPromptInstall, detectInstallPlatform, INSTALL_STEPS, promptInstall, subscribeInstall, type InstallPlatform } from '../services/installApp';

/** Abschnitt „Nexoria teilen“: Link anzeigen, über das Teilen-Menü teilen oder kopieren. */
export function ShareAppPanel() {
  const [outcome, setOutcome] = useState<ShareOutcome | null>(null);
  const url = getAppUrl();
  const sheet = canUseShareSheet();
  return (
    <section className="settings-panel panel" aria-labelledby="share-heading">
      <div className="panel-heading">
        <div className="settings-symbol"><Icon name="share" size={20} /></div>
        <div><h2 id="share-heading">Nexoria teilen</h2><p>Schick den Link an Freunde oder Familie</p></div>
      </div>
      <label className="field-label share-url-label">Link zur App
        <input className="text-input share-url" type="text" value={url} readOnly onFocus={(event) => event.currentTarget.select()} />
      </label>
      <div className="share-actions">
        {sheet && <button className="primary-action" type="button" onClick={async () => setOutcome(await shareApp())}><Icon name="share" size={18} /> Link teilen</button>}
        <button className={sheet ? 'secondary-action' : 'primary-action'} type="button" onClick={async () => setOutcome(await copyAppLink())}><Icon name="copy" size={18} /> Link kopieren</button>
      </div>
      <p className="share-status" role="status" aria-live="polite">{outcome ? shareMessage(outcome) : ''}</p>
    </section>
  );
}

/** Kompakter Knopf, z. B. auf der Startseite. */
export function ShareAppButton() {
  const [outcome, setOutcome] = useState<ShareOutcome | null>(null);
  return (
    <div className="share-inline">
      <button className="text-action" type="button" onClick={async () => setOutcome(await shareApp())}><Icon name="share" size={16} /> Nexoria teilen</button>
      <span className="share-status" role="status" aria-live="polite">{outcome ? shareMessage(outcome) : ''}</span>
    </div>
  );
}

/* ── Auf den Home-Bildschirm (seit RC31) ── */

function useInstallState() {
  const [, setTick] = useState(0);
  useEffect(() => subscribeInstall(() => setTick((n) => n + 1)), []);
  return { platform: detectInstallPlatform(), canPrompt: canPromptInstall() };
}

function InstallSteps({ platform, idPrefix }: { platform: Exclude<InstallPlatform, 'installed'>; idPrefix: string }) {
  const guide = INSTALL_STEPS[platform];
  return (
    <ol className="install-steps" id={`${idPrefix}-steps`} aria-label={`Schritte für ${guide.title}`}>
      {guide.steps.map((step) => <li key={step}>{step}</li>)}
    </ol>
  );
}

function InstallButton({ onDone }: { onDone: (message: string) => void }) {
  return (
    <button className="primary-action" type="button" onClick={async () => {
      const outcome = await promptInstall();
      onDone(outcome === 'accepted' ? 'Nexoria wird installiert.' : outcome === 'dismissed' ? 'Installation abgebrochen. Du kannst es jederzeit erneut versuchen.' : '');
    }}><Icon name="download" size={18} /> Jetzt installieren</button>
  );
}

/** Abschnitt „Auf den Home-Bildschirm“ im Profil: Kurzanleitung passend zum Gerät. */
export function InstallAppPanel() {
  const { platform, canPrompt } = useInstallState();
  const [message, setMessage] = useState('');
  const others = (Object.keys(INSTALL_STEPS) as Array<keyof typeof INSTALL_STEPS>).filter((key) => key !== platform);
  return (
    <section className="settings-panel panel install-panel" aria-labelledby="install-heading">
      <div className="panel-heading">
        <div className="settings-symbol"><Icon name="download" size={20} /></div>
        <div><h2 id="install-heading">Auf den Home-Bildschirm</h2><p>Nexoria wie eine App starten – mit eigenem Symbol und auch ohne Internet</p></div>
      </div>
      {platform === 'installed'
        ? <p className="install-done"><Icon name="check" size={18} /> Du nutzt Nexoria bereits als App vom Home-Bildschirm.</p>
        : <>
            {canPrompt && <div className="share-actions"><InstallButton onDone={setMessage} /></div>}
            <h3 className="install-subtitle">{canPrompt ? 'Oder von Hand' : 'So geht es'} · {INSTALL_STEPS[platform].title}</h3>
            <InstallSteps platform={platform} idPrefix="install-main" />
          </>}
      <p className="share-status" role="status" aria-live="polite">{message}</p>
      <details className="install-other">
        <summary>Anleitung für andere Geräte</summary>
        {others.map((key) => (
          <div key={key}>
            <h3 className="install-subtitle">{INSTALL_STEPS[key].title}</h3>
            <InstallSteps platform={key} idPrefix={`install-${key}`} />
          </div>
        ))}
      </details>
      <p className="install-note">Fortschritt und Einstellungen bleiben dabei auf diesem Gerät gespeichert. Hinweis für iPhone und iPad: Die App vom Home-Bildschirm hat einen eigenen Speicher – bisheriger Lernstand aus Safari wird nicht übernommen.</p>
    </section>
  );
}

/** Kompakter Hinweis auf der Startseite; erscheint nicht, wenn Nexoria schon installiert läuft. */
export function InstallAppHint() {
  const { platform, canPrompt } = useInstallState();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  if (platform === 'installed') return null;
  return (
    <div className="install-hint">
      <button className="text-action" type="button" aria-expanded={open} aria-controls="install-hint-body" onClick={() => setOpen((value) => !value)}><Icon name="download" size={16} /> Als App auf den Home-Bildschirm</button>
      <div id="install-hint-body" hidden={!open}>
        {canPrompt && <div className="share-actions"><InstallButton onDone={setMessage} /></div>}
        <h3 className="install-subtitle">{INSTALL_STEPS[platform].title}</h3>
        <InstallSteps platform={platform} idPrefix="install-hint" />
        <p className="share-status" role="status" aria-live="polite">{message}</p>
      </div>
    </div>
  );
}
