import type { AssistResponse } from '../../shared/types';
import type { Lang } from '../lib/filters';
import { PROVIDER_NAMES, ui } from '../i18n/strings';

/** Lifecycle of one /api/assist call, shown in the top bar or inside the details dialog. */
export type AssistState =
  | { origin: 'bar' | 'modal'; status: 'loading' }
  | { origin: 'bar' | 'modal'; status: 'error' }
  | { origin: 'bar' | 'modal'; status: 'done'; response: AssistResponse };

interface Props {
  state: AssistState | null;
  origin: 'bar' | 'modal';
  lang: Lang;
  onRetry?: () => void;
}

/** Grounded answer plus provider / language metadata. Renders nothing for other origins. */
export function AssistPanel({ state, origin, lang, onRetry }: Props) {
  const t = ui[lang];
  if (!state || state.origin !== origin) return null;

  if (state.status === 'loading') {
    return <div className="answer" role="status">{t.asking}</div>;
  }
  if (state.status === 'error') {
    return <div className="answer answer-error" role="alert">{t.askError} {onRetry && <button type="button" onClick={onRetry} data-tip={t.retry} title={t.retry}>{t.retry}</button>} <a href="tel:14555">{t.helplineCall("14555")}</a></div>;
  }

  const { response } = state;
  // Both languages are always returned; prefer the visitor's language and fall back to the other.
  const primary = lang === 'hi' ? response.answerHi : response.answerEn;
  const secondary = lang === 'hi' ? response.answerEn : response.answerHi;
  const text = primary.trim() || secondary.trim() || t.askError;
  const providerLabel = response.providerUsed ? t.answeredBy(PROVIDER_NAMES[response.providerUsed]) : t.offlineGuidance;

  return (
    <section className="answer" aria-live="polite" aria-label={t.assistTitle} lang={lang}>
      <p className="answer-text">{text}</p>
      <ul className="answer-meta">
        <li className={response.fallbackUsed ? 'chip chip-muted' : 'chip'}>{providerLabel}</li>
        <li className="chip chip-muted">{t.matched(response.matchedSchemes.length, response.matchedFacilities.length)}</li>
      </ul>
      <p className="answer-disclaimer">{t.aiDisclaimer}</p>
    </section>
  );
}
