import type { PageId, UserProfile } from '../../types';
import { Icon } from '../../components/Icon';

interface StartPageProps {
  profile: UserProfile;
  onNavigate: (page: PageId) => void;
}

export function StartPage({ profile, onNavigate }: StartPageProps) {
  const firstName = profile.name.trim();
  return (
    <div className="start-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">WILLKOMMEN</div>
          <h1>{firstName ? `Hallo, ${firstName}.` : 'Willkommen bei Nexoria.'}</h1>
          <p>Hier beginnt dein nächster Gedanke.</p>
        </div>
        <button className="welcome-avatar" onClick={() => onNavigate('profil')} aria-label="Profil und Einstellungen öffnen">
          <span>{profile.avatar}</span>
          <small>Profil</small>
        </button>
      </section>

      <section className="brand-stage" aria-label="Nexoria – Wissen, Denken, Lernen, Entdecken">
        <div className="brand-stage-glow" aria-hidden="true" />
        <img src="./images/nexoria-logo.svg" className="hero-logo" alt="Nexoria – Wissen, Denken, Lernen, Entdecken" />
      </section>

      <div className="section-title-row">
        <div>
          <div className="eyebrow">DEIN ÜBERBLICK</div>
          <h2>Dein Lernraum entsteht.</h2>
        </div>
        <span className="setup-pill">GRUNDGERÜST AKTIV</span>
      </div>

      <div className="home-grid">
        <section className="home-card continue-card">
          <div className="home-card-icon"><Icon name="sparkles" size={23} /></div>
          <div className="home-card-content">
            <span className="card-overline">WEITERLERNEN</span>
            <h3>Dein nächster Schritt</h3>
            <p>Sobald Lerninhalte bereitstehen, kannst du hier direkt weitermachen.</p>
            <button className="text-action" onClick={() => onNavigate('wissen')}>Wissen entdecken <Icon name="chevron" size={16} /></button>
          </div>
        </section>

        <section className="home-card progress-card">
          <div className="home-card-icon muted-icon"><Icon name="target" size={23} /></div>
          <div className="home-card-content">
            <span className="card-overline">FORTSCHRITT</span>
            <h3>Dein Lernstand</h3>
            <p>Hier erscheinen später deine Lernentwicklung und persönlichen Erfolge.</p>
            <span className="empty-state-label">Noch keine Lernaktivitäten</span>
          </div>
        </section>
      </div>

      <section className="discover-section">
        <div className="section-title-row compact-title">
          <div>
            <div className="eyebrow">DEINE MÖGLICHKEITEN</div>
            <h2>Womit möchtest du starten?</h2>
          </div>
        </div>
        <div className="discover-grid">
          <button className="discover-card" onClick={() => onNavigate('wissen')}>
            <span className="discover-icon knowledge"><Icon name="book" size={22} /></span>
            <span className="discover-text"><strong>Wissen</strong><small>Neue Themen entdecken</small></span>
            <Icon name="chevron" size={17} />
          </button>
          <button className="discover-card" onClick={() => onNavigate('denken')}>
            <span className="discover-icon thinking"><Icon name="brain" size={22} /></span>
            <span className="discover-text"><strong>Denken</strong><small>Knobeln und kombinieren</small></span>
            <Icon name="chevron" size={17} />
          </button>
          <button className="discover-card" onClick={() => onNavigate('lernen')}>
            <span className="discover-icon learning"><Icon name="graduation" size={22} /></span>
            <span className="discover-text"><strong>Lernen</strong><small>Kompetenzen aufbauen</small></span>
            <Icon name="chevron" size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}
