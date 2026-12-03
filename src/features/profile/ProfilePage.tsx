import { AVATAR_OPTIONS, type UserProfile, type ThemePreference, type TextScale, type DifficultyPreference } from '../../types';
import { Icon } from '../../components/Icon';

interface ProfilePageProps {
  profile: UserProfile;
  onChange: (patch: Partial<UserProfile>) => void;
  storageAvailable: boolean;
}

const themeOptions: Array<{ value: ThemePreference; label: string; icon: 'moon' | 'sun' | 'monitor'; detail: string }> = [
  { value: 'dark', label: 'Dunkel', icon: 'moon', detail: 'Dunkles Erscheinungsbild' },
  { value: 'light', label: 'Hell', icon: 'sun', detail: 'Helles Erscheinungsbild' },
  { value: 'system', label: 'System', icon: 'monitor', detail: 'Geräteeinstellung übernehmen' },
];

const difficultyOptions: Array<{ value: DifficultyPreference; label: string; detail: string }> = [
  { value: 'adaptive', label: 'Automatisch anpassen', detail: 'Nexoria passt die Schwierigkeit schrittweise an deine Ergebnisse an.' },
  { value: 'easy', label: 'Leicht', detail: 'Bevorzugt leichtere Aufgaben.' },
  { value: 'balanced', label: 'Ausgewogen', detail: 'Bevorzugt leichte und mittlere Aufgaben.' },
  { value: 'challenging', label: 'Anspruchsvoll', detail: 'Bevorzugt mittlere und schwierige Aufgaben.' },
];

const textOptions: Array<{ value: TextScale; label: string }> = [
  { value: 'normal', label: 'Standard' },
  { value: 'large', label: 'Groß' },
  { value: 'largest', label: 'Sehr groß' },
];

export function ProfilePage({ profile, onChange, storageAvailable }: ProfilePageProps) {
  return (
    <>
      <div className="page-heading">
        <div className="eyebrow">NEXORIA / PROFIL</div>
        <h1>Dein Profil</h1>
        <p>Gestalte deinen persönlichen Lernraum. Deine Angaben werden nur auf diesem Gerät gespeichert.</p>
      </div>

      <section className="profile-intro panel">
        <div className="profile-avatar-large" aria-hidden="true">{profile.avatar}</div>
        <div>
          <span className="card-overline">DEIN PROFIL</span>
          <h2>{profile.name.trim() || 'Dein Name'}</h2>
          <p>Ein Profil für diese Installation.</p>
        </div>
      </section>

      <section className="settings-panel panel" aria-labelledby="personal-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="user" size={20} /></div>
          <div><h2 id="personal-heading">Persönliche Angaben</h2><p>Name und Avatar</p></div>
        </div>
        <label className="field-label" htmlFor="profile-name">Anzeigename</label>
        <input
          id="profile-name"
          className="text-input"
          type="text"
          autoComplete="nickname"
          maxLength={24}
          value={profile.name}
          onChange={(event) => onChange({ name: event.currentTarget.value })}
          placeholder="Wie möchtest du genannt werden?"
        />
        <div className="field-row-heading">
          <span className="field-label">Avatar auswählen</span>
          <span className="field-hint">Nur vorgegebene Motive</span>
        </div>
        <div className="avatar-picker" role="group" aria-label="Avatar auswählen">
          {AVATAR_OPTIONS.map((avatar) => (
            <button
              key={avatar}
              className={`avatar-option${profile.avatar === avatar ? ' selected' : ''}`}
              onClick={() => onChange({ avatar })}
              aria-label={`Avatar ${avatar} auswählen`}
              aria-pressed={profile.avatar === avatar}
            >
              {avatar}
            </button>
          ))}
        </div>
      </section>

      <section className="settings-panel panel" aria-labelledby="appearance-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="sun" size={20} /></div>
          <div><h2 id="appearance-heading">Darstellung</h2><p>So sieht Nexoria auf deinem Gerät aus</p></div>
        </div>
        <div className="theme-options" role="group" aria-label="Erscheinungsbild auswählen">
          {themeOptions.map((option) => (
            <button
              key={option.value}
              className={`theme-option${profile.theme === option.value ? ' selected' : ''}`}
              onClick={() => onChange({ theme: option.value })}
              aria-pressed={profile.theme === option.value}
            >
              <Icon name={option.icon} size={19} />
              <strong>{option.label}</strong>
              <small>{option.detail}</small>
            </button>
          ))}
        </div>
        <div className="setting-divider" />
        <div className="field-row-heading">
          <span className="field-label">Textgröße</span>
          <span className="field-hint">Kann jederzeit geändert werden</span>
        </div>
        <div className="text-scale-options" role="group" aria-label="Textgröße auswählen">
          {textOptions.map((option) => (
            <button
              key={option.value}
              className={`scale-option${profile.textScale === option.value ? ' selected' : ''}`}
              onClick={() => onChange({ textScale: option.value })}
              aria-pressed={profile.textScale === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      <section className="settings-panel panel" aria-labelledby="difficulty-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="settings" size={20} /></div>
          <div><h2 id="difficulty-heading">Schwierigkeitssteuerung</h2><p>Wie Nexoria passende Aufgaben auswählt</p></div>
        </div>
        <div className="difficulty-preference-options" role="group" aria-label="Schwierigkeitspräferenz auswählen">
          {difficultyOptions.map((option) => (
            <button
              key={option.value}
              className={`difficulty-preference-option${profile.difficultyPreference === option.value ? ' selected' : ''}`}
              onClick={() => onChange({ difficultyPreference: option.value })}
              aria-pressed={profile.difficultyPreference === option.value}
            >
              <span className="difficulty-preference-radio" aria-hidden="true" />
              <span><strong>{option.label}</strong><small>{option.detail}</small></span>
            </button>
          ))}
        </div>
        <p className="field-hint difficulty-note">Automatisch anpassen ist die Standardeinstellung. Die tatsächliche adaptive Steuerung wird schrittweise ergänzt. Altersfreigaben bleiben immer verbindlich.</p>
      </section>

      <section className="local-data-note" aria-live="polite">
        <span className={`local-status-dot${storageAvailable ? '' : ' unavailable'}`} />
        <div>
          <strong>{storageAvailable ? 'Lokal gespeichert' : 'Lokale Speicherung nicht verfügbar'}</strong>
          <p>{storageAvailable ? 'Profilname, Avatar und Einstellungen bleiben in diesem Browser auf diesem Gerät.' : 'Dein Browser blockiert die Speicherung. Änderungen können nach dem Schließen verloren gehen.'}</p>
        </div>
        <Icon name="shield" size={20} />
      </section>
    </>
  );
}
