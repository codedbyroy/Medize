import { ExternalLink } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ChecklistItem, Facility, Scheme } from '../../shared/types';
import type { Lang } from '../lib/filters';
import { callableNumber, mapsSearchUrl } from '../lib/links';
import { cityLabel, facilityTypeLabel, schemeDisplayCode, ui } from '../i18n/strings';
import { PhoneIcon, MapPinIcon, CopyIcon, PrinterIcon, XIcon } from './Icons';
import { AssistPanel, type AssistState } from './AssistPanel';

export type DetailItem = Facility | Scheme;

interface Props {
  item: DetailItem;
  lang: Lang;
  assist: AssistState | null;
  onAsk: (item: DetailItem) => void;
  onClose: () => void;
}

const isFacility = (item: DetailItem): item is Facility => 'facilityType' in item;
const storageKey = (id: string) => `medize:${id}`;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Checkbox state per checklist item, persisted per service in localStorage. */
function readTicks(id: string): Record<string, boolean> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(storageKey(id)) ?? '{}');
    return parsed && typeof parsed === 'object' ? parsed as Record<string, boolean> : {};
  } catch {
    return {};
  }
}

function itemLabel(item: ChecklistItem, lang: Lang) {
  return lang === 'hi' ? item.hi : item.en;
}

export function DetailsDialog({ item, lang, assist, onAsk, onClose }: Props) {
  const t = ui[lang];
  const dialogRef = useRef<HTMLDivElement>(null);
  const [ticks, setTicks] = useState<Record<string, boolean>>(() => readTicks(item.id));
  const [previousTicks, setPreviousTicks] = useState<Record<string, boolean> | null>(null);
  const [toast, setToast] = useState('');
  const title = lang === 'hi' ? item.nameHi : item.nameEn;
  const checklist = item.documents;
  const ticked = checklist.filter((doc) => ticks[doc.id]).length;

  // Reload saved progress when the dialog switches to another service.
  useEffect(() => {
    setTicks(readTicks(item.id));
  }, [item.id]);

  // Focus management: remember the opener, move focus into the dialog, keep Tab
  // inside it, and give focus back to the opener on Escape / Close.
  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    dialog?.focus();

    const focusables = () => Array.from(dialog?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) {
        event.preventDefault();
        dialog?.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && (active === first || active === dialog || !active || !dialog?.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !active || !dialog?.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
      // Restore focus to whatever opened the dialog (the card CTA).
      if (opener && opener.isConnected) opener.focus();
    };
  }, [onClose]);

  const toggle = (id: string, checked: boolean) => {
    const next = { ...ticks, [id]: checked };
    setTicks(next);
    try { localStorage.setItem(storageKey(item.id), JSON.stringify(next)); } catch { /* Browser storage can be unavailable. */ }
  };

  const reset = () => {
    setPreviousTicks(ticks);
    setToast(t.checklistCleared);
    setTicks({});
    try { localStorage.removeItem(storageKey(item.id)); } catch { /* Browser storage can be unavailable. */ }
  };

  // A helpline row stores its number in `helpline`; a facility may also carry a
  // published landline in `phone`. Both are directly callable.
  const callNumber = isFacility(item) ? (item.facilityType !== 'helpline' && callableNumber(item) === '108' ? null : callableNumber(item)) : item.helpline;
  const openingHours = isFacility(item)
    ? (item.is24x7 ? t.open24 : t.confirmTimings)
    : null;

  return (
    <div
      className="backdrop"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex={-1} ref={dialogRef} lang={lang}>
        <button className="close" onClick={onClose} data-tip={t.closeDetails} title={t.closeDetails} aria-label={t.closeDetails}><XIcon /></button>
        <h2 id="dialog-title">{title}</h2>

        <dl className="facts">
          {isFacility(item) ? (
            <>
              <dt>{t.address}</dt>
              <dd>{lang === 'hi' ? item.addressHi : item.addressEn}</dd>
              <dt>{t.facility}</dt>
              <dd>{facilityTypeLabel(item.facilityType, lang, 'long')}</dd>
              <dt>{t.linkedSchemes}</dt>
              <dd>{item.schemeCodes.length ? item.schemeCodes.map(schemeDisplayCode).join(', ') : t.noSchemeLink}</dd>
              <dt>{t.coverage}</dt>
              <dd>{[item.cashless ? t.cashless : null, openingHours].filter(Boolean).join(' · ') || t.schemeRules}</dd>
              <dt>{t.eligibility}</dt>
              <dd>{t.confirmProvider}</dd>
            </>
          ) : (
            <>
              <dt>{t.description}</dt>
              <dd>{lang === 'hi' ? item.descriptionHi : item.descriptionEn}</dd>
              <dt>{t.coverage}</dt>
              <dd>{lang === 'hi' ? item.coverageHi : item.coverageEn}</dd>
              <dt>{t.eligibility}</dt>
              <dd>{lang === 'hi' ? item.eligibilityHi : item.eligibilityEn}</dd>
            </>
          )}
        </dl>

        <p className="contact">
          {callNumber && <a className="primary cta" href={`tel:${callNumber}`} data-tip={t.callNow} title={t.callNow}><PhoneIcon /> {t.callNow} · {callNumber}</a>}
          {isFacility(item) && !callNumber && <><span className="muted">{t.unverifiedPhone}</span> <a href="tel:14555">{t.helplineCall("14555")} ({t.pmjayLabel})</a> <a href="tel:104">{t.helplineCall("104")} ({t.adviceLabel})</a></>}
          {isFacility(item) && (
            <a className="cta-secondary" data-tip={t.directions} title={t.directions} href={mapsSearchUrl(item)} target="_blank" rel="noreferrer">
              <MapPinIcon /> {t.directions}{item.city ? ` · ${cityLabel(item.city, lang)}` : ''} <ExternalLink aria-label={t.portal}><title>{t.portal}</title></ExternalLink>
            </a>
          )}
          {item.officialUrl && (
            <a href={item.officialUrl} data-tip={t.portal} title={t.portal} target="_blank" rel="noreferrer">{t.portal} <ExternalLink aria-label={t.portal}><title>{t.portal}</title></ExternalLink></a>
          )}
        </p>

        <h3>{`${t.docs} · ${ticked}/${checklist.length} ${t.ready}`}</h3>
        <p className="note">{checklist.length ? t.checklistPrivacy : t.noChecklist}</p>
        {checklist.map((doc) => (
          <label className="check" key={doc.id}>
            <input
              type="checkbox"
              checked={Boolean(ticks[doc.id])}
              onChange={(event) => toggle(doc.id, event.target.checked)}
            />
            <span>{itemLabel(doc, lang)}</span>
            <small>{doc.required ? t.required : t.optional}</small>
          </label>
        ))}

        <div className="actions">
          <button className="clear" onClick={reset} data-tip={t.reset} title={t.reset}>{t.reset}</button>
          <button data-tip={t.copyWhatsApp} title={t.copyWhatsApp} onClick={() => { const text = [title, ...checklist.map((doc) => `${ticks[doc.id] ? '☑' : '☐'} ${itemLabel(doc, lang)}`)].join('\n'); void navigator.clipboard.writeText(text).then(() => setToast(lang === 'hi' ? 'कॉपी हो गया' : 'Copied')).catch(() => setToast(lang === 'hi' ? 'कॉपी नहीं हुआ' : 'Copy failed')); }}><CopyIcon /> {t.copyWhatsApp}</button>
          <button onClick={() => window.print()} data-tip={t.printChecklist} title={t.printChecklist}><PrinterIcon /> {t.printChecklist}</button>
          <button className="primary" onClick={() => onAsk(item)} data-tip={t.ask} title={t.ask} disabled={assist?.status === 'loading'}>
            {t.ask}
          </button>
        </div>
        <p role="status">{toast} {previousTicks && <button className="clear" onClick={() => { setTicks(previousTicks); try { localStorage.setItem(storageKey(item.id), JSON.stringify(previousTicks)); } catch { /* Browser storage can be unavailable. */ } setPreviousTicks(null); setToast(''); }}>{t.undo}</button>}</p>
        <p className="note">{t.localOnlyHint}</p>
        <AssistPanel state={assist} origin="modal" lang={lang} onRetry={() => onAsk(item)} />

        <p className="note">{t.disclaimer}</p>
      </div>
    </div>
  );
}
