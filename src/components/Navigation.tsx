import type { PageId, UserProfile } from '../types';
import { PAGE_META } from '../types';
import { Icon, type IconName } from './Icon';

const items: Array<{ id: PageId; icon: IconName }> = [
  { id: 'start', icon: 'home' },
  { id: 'wissen', icon: 'book' },
  { id: 'denken', icon: 'brain' },
  { id: 'lernen', icon: 'graduation' },
  { id: 'profil', icon: 'user' },
];

interface NavigationProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  profile: UserProfile;
}

export function Navigation({ activePage, onNavigate, profile }: NavigationProps) {
  return (
    <>
      <aside className="sidebar" aria-label="Seitennavigation">
        <button className="brand-lockup" onClick={() => onNavigate('start')}>
          <img src="./icons/nexoria-app-icon.svg" alt="" className="brand-icon" />
          <span className="brand-copy">
            <strong>NEXORIA</strong>
            <small>WISSEN · DENKEN · LERNEN</small>
            <span className="visually-hidden"> – zur Startseite</span>
          </span>
        </button>

        <div className="sidebar-caption">DEIN LERNRAUM</div>
        <nav className="nav-list">
          {items.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                className={`nav-item${active ? ' is-active' : ''}`}
                key={item.id}
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
              >
                <Icon name={item.icon} size={21} />
                <span>{PAGE_META[item.id].label}</span>
                {active && <span className="nav-active-indicator" aria-hidden="true" />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <Icon name="shield" size={17} />
            <span>Deine Angaben bleiben auf diesem Gerät.</span>
          </div>
          <button className="mini-profile" onClick={() => onNavigate('profil')}>
            <span className="avatar avatar-small" aria-hidden="true">{profile.avatar}</span>
            <span className="mini-profile-copy">
              <strong>{profile.name.trim() || 'Dein Profil'}</strong>
              <small>Persönliche Einstellungen</small>
            </span>
            <Icon name="chevron" size={16} />
          </button>
        </div>
      </aside>

      <nav className="mobile-nav" aria-label="Hauptnavigation">
        {items.map((item) => {
          const active = activePage === item.id;
          return (
            <button
              className={`mobile-nav-item${active ? ' is-active' : ''}`}
              key={item.id}
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
            >
              <Icon name={item.icon} size={22} />
              <span>{PAGE_META[item.id].label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
