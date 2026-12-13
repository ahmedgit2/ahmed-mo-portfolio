import { Component, type ReactNode } from 'react';
import i18next from 'i18next';

type State = { failed: boolean };

/**
 * Last line of defence against a blank page: if rendering throws (most often
 * a page chunk that failed to load even after the automatic reload in
 * main.tsx), show a short message and a reload button instead of nothing.
 */
export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const t = i18next.t.bind(i18next);
    return (
      <div className="crash" role="alert">
        <p>{t('common.loadError', { defaultValue: 'This page failed to load — usually because the site was just updated.' })}</p>
        <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
          {t('common.reload', { defaultValue: 'Reload' })}
        </button>
      </div>
    );
  }
}
