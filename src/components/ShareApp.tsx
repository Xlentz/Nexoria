import { useState } from 'react';
import { Icon } from './Icon';
import { canUseShareSheet, copyAppLink, getAppUrl, shareApp, shareMessage, type ShareOutcome } from '../services/shareApp';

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
