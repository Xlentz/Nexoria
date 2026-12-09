import { Component, type ErrorInfo, type ReactNode } from 'react';

type ErrorBoundaryProps = {
  children: ReactNode;
  /**
   * 'page': a single page failed; navigation and app frame stay usable.
   * 'app': the whole app failed (outermost fallback); there is no navigation.
   */
  scope?: 'page' | 'app';
};
type ErrorBoundaryState = { hasError: boolean };

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Nexoria konnte eine Ansicht nicht darstellen.', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    if (this.props.scope === 'page') {
      return (
        <section className="pilot-panel" role="alert">
          <h1>Diese Ansicht konnte nicht geladen werden.</h1>
          <p>Du kannst über die Navigation in einen anderen Bereich wechseln oder die App neu laden.</p>
          <button className="primary-action" type="button" onClick={() => window.location.reload()}>App neu laden</button>
        </section>
      );
    }
    return (
      <main className="main-content" role="alert">
        <section className="pilot-panel">
          <h1>Nexoria konnte nicht geladen werden.</h1>
          <p>Bitte lade die App neu. Deine Lerndaten bleiben auf diesem Gerät gespeichert.</p>
          <button className="primary-action" type="button" onClick={() => window.location.reload()}>App neu laden</button>
        </section>
      </main>
    );
  }
}
