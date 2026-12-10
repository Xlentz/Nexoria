import { applyUpdate, dismissUpdateHint, dismissUpdateNotice, useAppUpdate } from '../services/appUpdate';
import { Icon } from './Icon';

/**
 * Hinweis oben in der App: neue Version gefunden (mit Knopf zum Laden) oder Bestätigung nach einem Update.
 * Ein automatisch gefundenes Update wird nie ungefragt geladen, damit eine laufende Aufgabe erhalten bleibt.
 */
export function UpdateBanner() {
  const update = useAppUpdate();

  if ((update.status === 'available' || update.status === 'updating') && !update.dismissed) {
    return (
      <div className="update-banner" role="status">
        <Icon name="sparkles" size={18} />
        <p><strong>Neue Version verfügbar.</strong> {update.remote ? `Version ${update.remote.version} ist bereit.` : ''}</p>
        <div className="update-banner-actions">
          <button className="primary-action" type="button" onClick={() => void applyUpdate()} disabled={update.status === 'updating'}>
            {update.status === 'updating' ? 'Wird geladen …' : 'Jetzt aktualisieren'}
          </button>
          <button className="text-action" type="button" onClick={dismissUpdateHint} disabled={update.status === 'updating'}>Später</button>
        </div>
      </div>
    );
  }

  if (update.updatedTo) {
    return (
      <div className="update-banner is-done" role="status">
        <Icon name="sparkles" size={18} />
        <p><strong>Nexoria ist aktualisiert.</strong> Du nutzt jetzt Version {update.updatedTo}.</p>
        <button className="update-banner-close" type="button" onClick={dismissUpdateNotice} aria-label="Hinweis schließen">×</button>
      </div>
    );
  }

  if (update.status === 'error' && update.remote && update.remote.version && !update.dismissed && update.message.startsWith('Das Update')) {
    return (
      <div className="update-banner is-error" role="alert">
        <Icon name="alert-triangle" size={18} />
        <p>{update.message}</p>
        <button className="update-banner-close" type="button" onClick={dismissUpdateHint} aria-label="Hinweis schließen">×</button>
      </div>
    );
  }

  return null;
}
