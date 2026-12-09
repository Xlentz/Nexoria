import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import { ErrorBoundary } from './components/ErrorBoundary';
import './styles/app.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Das App-Element #root wurde nicht gefunden.');

createRoot(rootElement).render(
  <StrictMode>
    <ErrorBoundary scope="app"><App /></ErrorBoundary>
  </StrictMode>,
);
