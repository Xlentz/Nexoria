import type { PageId } from '../types';
import { PAGE_META } from '../types';
import { Icon, type IconName } from '../components/Icon';

export function PageHeading({ page }: { page: Exclude<PageId, 'start'> }) {
  const meta = PAGE_META[page];
  return (
    <div className="page-heading">
      <div className="eyebrow">NEXORIA / {meta.label.toUpperCase()}</div>
      <h1>{meta.title}</h1>
      <p>{meta.description}</p>
    </div>
  );
}

export function EmptyPanel({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return (
    <section className="empty-panel" aria-labelledby="empty-panel-title">
      <div className="empty-icon"><Icon name={icon} size={29} /></div>
      <div className="empty-copy">
        <div className="empty-kicker">BEREICH WIRD AUFGEBAUT</div>
        <h2 id="empty-panel-title">{title}</h2>
        <p>{text}</p>
        <span className="coming-soon"><span /> Inhalte folgen schrittweise</span>
      </div>
    </section>
  );
}
