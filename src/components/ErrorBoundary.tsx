import { Component, type ErrorInfo, type ReactNode } from 'react';

type ErrorBoundaryProps = { children: ReactNode };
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
    if (this.state.hasError) {
      return (
        <main className="main-content" role="alert">
          <section className="pilot-panel">
            <h1>Diese Ansicht konnte nicht geladen werden.</h1>
            <p>Die App bleibt geöffnet. Lade die Seite neu oder wechsle zu einem anderen Bereich.</p>
            <button className="primary-action" type="button" onClick={() => window.location.reload()}>App neu laden</button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}
