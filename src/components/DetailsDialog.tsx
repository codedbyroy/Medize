import { useEffect, useRef, useState } from 'react';
import type { ChecklistItem, Facility, Scheme } from '../../shared/types';
import type { Lang } from '../lib/filters';
import { facilityTypeLabel, ui } from '../i18n/strings';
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
  const title = lang === 'hi' ? item.nameHi : item.nameEn;
  const checklist = item.documents;
  const ticked = checklist.filter((doc) => ticks[doc.id]).length;

  // Reload saved progress when the dialog switches to another service.
  useEffect(() => {
    setTicks(readTicks(item.id));
  }, [item.id]);

  useEffect(() => {
    dialogRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [onClose]);

  const toggle = (id: string, checked: boolean) => {
    const next = { ...ticks, [id]: checked };
    setTicks(next);
    localStorage.setItem(storageKey(item.id), JSON.stringify(next));
  };

  const reset = () => {
    setTicks({});
    localStorage.removeItem(storageKey(item.id));
  };

  const phone = isFacility(item) ? item.phone : item.helpline;

  return (
    <div
      className="backdrop"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex={-1} ref={dialogRef} lang={lang}>
        <button className="close" onClick={onClose} aria-label={t.closeDetails}>×</button>
        <h2 id="dialog-title">{title}</h2>

        <dl className="facts">
          {isFacility(item) ? (
            <>
              <dt>{t.address}</dt>
              <dd>{lang === 'hi' ? item.addressHi : item.addressEn}</dd>
              <dt>{t.facility}</dt>
              <dd>{facilityTypeLabel(item.facilityType, lang, 'long')}</dd>
              <dt>{t.linkedSchemes}</dt>
              <dd>{item.schemeCodes.length ? item.schemeCodes.join(', ') : t.noSchemeLink}</dd>
              <dt>{t.coverage}</dt>
              <dd>
                {[item.cashless ? t.cashless : null, item.is24x7 ? t.open24 : null].filter(Boolean).join(' · ') || t.schemeRules}
              </dd>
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
          {phone && <a href={`tel:${phone}`}>☎ {phone}</a>}
          {item.officialUrl && (
            <a href={item.officialUrl} target="_blank" rel="noreferrer">{t.portal} ↗</a>
          )}
        </p>

        <h3>{`${t.docs} · ${ticked}/${checklist.length} ${t.ready}`}</h3>
        {checklist.length === 0 && <p className="muted">{t.noChecklist}</p>}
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
          <button onClick={reset}>{t.reset}</button>
          <button className="primary" onClick={() => onAsk(item)} disabled={assist?.status === 'loading'}>
            {t.ask}
          </button>
        </div>
        <AssistPanel state={assist} origin="modal" lang={lang} />

        <p className="note">{t.disclaimer}</p>
      </div>
    </div>
  );
}
