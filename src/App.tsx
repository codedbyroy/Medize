import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import type { AssistRequest, Facility, Scheme } from '../shared/types';
import {
  ApiError,
  askAssist,
  buildAssistRequest,
  getFacilities,
  getHealth,
  getSchemes,
  getStates,
} from './lib/api';
import {
  CENTRAL_SCHEME_FILTERS,
  FACILITY_TYPES,
  STATE_SCHEME_FILTER,
  facilityApiParams,
  facilityMatches,
  hasActiveFilters,
  parseFilters,
  schemeCodeOf,
  schemeMatches,
  serializeFilters,
  stateSchemeCodes,
  type Filters,
  type Lang,
} from './lib/filters';
import { facilityTypeLabel, ui } from './i18n/strings';
import { AssistPanel, type AssistState } from './components/AssistPanel';
import { DetailsDialog, type DetailItem } from './components/DetailsDialog';

/** Facilities per request / "Show more" step (the Worker caps a page at 200). */
const PAGE_SIZE = 50;
const EMERGENCY_NUMBERS = ['108', '112', '104', '14555'];
const QUICK_STATES = ['KA', 'MH', 'DL', 'TN'];

type Source = 'checking' | 'live' | 'offline';
type Catalogue = typeof import('./data/catalog');
interface StateChoice { code: string; nameEn: string; nameHi: string }

const isFacility = (item: DetailItem): item is Facility => 'facilityType' in item;

function useDebounced<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

/** Offline facility list: the fallback catalogue filtered with the same rules as the API. */
function offlineFacilities(catalogue: Catalogue, criteria: Filters): Facility[] {
  const stateCodes = stateSchemeCodes(catalogue.fallbackSchemes);
  return catalogue.fallbackFacilities.filter((facility) => facilityMatches(facility, criteria, stateCodes));
}

export default function App() {
  const [filters, setFilters] = useState<Filters>(() => parseFilters(location.search));
  const [source, setSource] = useState<Source>('checking');
  const [catalogue, setCatalogue] = useState<Catalogue | null>(null);
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [states, setStates] = useState<StateChoice[]>([]);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [facilityTotal, setFacilityTotal] = useState(0);
  const [facilityStatus, setFacilityStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [modal, setModal] = useState<DetailItem | null>(null);
  const [question, setQuestion] = useState('');
  const [questionError, setQuestionError] = useState(false);
  const [assist, setAssist] = useState<AssistState | null>(null);
  const assistSeq = useRef(0);

  const lang = filters.lang;
  const t = ui[lang];
  const debouncedQ = useDebounced(filters.q, 250);
  // Only the fields that change the result set drive fetches (not `lang`).
  const criteria = useMemo<Filters>(
    () => ({ ...filters, q: debouncedQ }),
    [filters.state, filters.type, filters.scheme, debouncedQ], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const criteriaKey = JSON.stringify([criteria.state, criteria.type, criteria.scheme, criteria.q]);
  const criteriaKeyRef = useRef(criteriaKey);
  criteriaKeyRef.current = criteriaKey;

  const update = (key: 'state' | 'type' | 'scheme' | 'q', value: string) => setFilters((f) => ({ ...f, [key]: value }));
  const setLang = (value: Lang) => setFilters((f) => ({ ...f, lang: value }));
  const clearFilters = () => setFilters((f) => ({ ...f, state: '', type: '', scheme: '', q: '' }));

  // ---- URL sync: filters <-> query string -------------------------------
  useEffect(() => {
    const onPopState = () => setFilters(parseFilters(location.search));
    addEventListener('popstate', onPopState);
    return () => removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const query = serializeFilters(filters);
    const next = `${location.pathname}${query ? `?${query}` : ''}`;
    if (next !== `${location.pathname}${location.search}`) history.replaceState(null, '', next);
  }, [filters]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // ---- Data source: live Worker API, or the offline catalogue ------------
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const loadLive = async () => {
      const health = await getHealth(signal);
      if (!health.ok || health.db !== 'ready') throw new ApiError('database unavailable', 503);
      const [schemeList, stateList] = await Promise.all([getSchemes(signal), getStates(signal)]);
      if (!schemeList.length) throw new ApiError('empty catalogue', 503);
      if (signal.aborted) return;
      setSchemes(schemeList);
      setStates(stateList.filter((s) => s.code !== 'IN').map((s) => ({ code: s.code, nameEn: s.nameEn, nameHi: s.nameHi })));
      setSource('live');
    };
    loadLive().catch(async () => {
      if (signal.aborted) return;
      const offline = await import('./data/catalog');
      if (signal.aborted) return;
      setCatalogue(offline);
      setSchemes(offline.fallbackSchemes);
      setStates(offline.fallbackStates);
      setSource('offline');
    });
    return () => controller.abort();
  }, []);

  // ---- Facilities: server-side filters when live, local filters offline ---
  useEffect(() => {
    if (source === 'checking') return;
    if (source === 'offline') {
      if (!catalogue) return;
      const matches = offlineFacilities(catalogue, criteria);
      setFacilities(matches.slice(0, PAGE_SIZE));
      setFacilityTotal(matches.length);
      setFacilityStatus('idle');
      return;
    }
    const controller = new AbortController();
    setFacilityStatus('loading');
    getFacilities(facilityApiParams(criteria, PAGE_SIZE, 0), controller.signal)
      .then((page) => {
        setFacilities(page.items);
        setFacilityTotal(page.total);
        setFacilityStatus('idle');
      })
      .catch(() => {
        if (!controller.signal.aborted) setFacilityStatus('error');
      });
    return () => controller.abort();
  }, [source, catalogue, criteriaKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadMore = async () => {
    const key = criteriaKey;
    if (source === 'offline') {
      if (catalogue) setFacilities(offlineFacilities(catalogue, criteria).slice(0, facilities.length + PAGE_SIZE));
      return;
    }
    setFacilityStatus('loading');
    try {
      const page = await getFacilities(facilityApiParams(criteria, PAGE_SIZE, facilities.length));
      if (key !== criteriaKeyRef.current) return; // filters changed while loading
      setFacilities((previous) => [...previous, ...page.items]);
      setFacilityTotal(page.total);
      setFacilityStatus('idle');
    } catch {
      if (key === criteriaKeyRef.current) setFacilityStatus('error');
    }
  };

  const schemeCards = useMemo(
    () => schemes.filter((scheme) => schemeMatches(scheme, criteria)),
    [schemes, criteriaKey], // eslint-disable-line react-hooks/exhaustive-deps
  );

  // ---- AI assist (top bar and checklist dialog share one request path) ----
  const runAssist = useCallback(async (origin: 'bar' | 'modal', request: AssistRequest) => {
    const seq = ++assistSeq.current;
    setAssist({ origin, status: 'loading' });
    try {
      const response = await askAssist(request);
      if (seq === assistSeq.current) setAssist({ origin, status: 'done', response });
    } catch {
      if (seq === assistSeq.current) setAssist({ origin, status: 'error' });
    }
  }, []);

  const askFromBar = () => {
    const trimmed = question.trim();
    if (!trimmed) {
      setQuestionError(true);
      return;
    }
    setQuestionError(false);
    void runAssist('bar', buildAssistRequest({
      question: trimmed,
      lang,
      state: filters.state,
      type: filters.type,
      schemeCode: schemeCodeOf(filters),
    }));
  };

  const askAboutItem = (item: DetailItem) => {
    const request = isFacility(item)
      ? buildAssistRequest({
        question: `Eligibility and documents for ${item.nameEn}`,
        lang,
        state: item.stateCode,
        type: item.facilityType,
        schemeCode: item.schemeCodes[0],
      })
      : buildAssistRequest({
        question: `Eligibility, documents and coverage for ${item.nameEn} (${item.code})`,
        lang,
        state: item.stateCode ?? undefined,
        schemeCode: item.code,
      });
    void runAssist('modal', request);
  };

  const openItem = (item: DetailItem) => {
    setAssist((previous) => (previous?.origin === 'modal' ? null : previous));
    setModal(item);
  };
  const closeModal = useCallback(() => {
    setModal(null);
    setAssist((previous) => (previous?.origin === 'modal' ? null : previous));
  }, []);

  const titleOf = (item: DetailItem) => (lang === 'hi' ? item.nameHi : item.nameEn);
  const stateName = (code: string) => {
    const match = states.find((s) => s.code === code);
    return match ? (lang === 'hi' ? match.nameHi : match.nameEn) : code;
  };
  const sortedStates = useMemo(
    () => [...states].sort((a, b) => (lang === 'hi' ? a.nameHi : a.nameEn).localeCompare(lang === 'hi' ? b.nameHi : b.nameEn, lang)),
    [states, lang],
  );
  const schemeChoices = [...CENTRAL_SCHEME_FILTERS, STATE_SCHEME_FILTER];
  const apiLabel = source === 'live' ? t.online : source === 'offline' ? t.offline : t.checking;
  const showingSchemes = !filters.type;

  return (
    <main className="shell">
      <header className="topbar">
        <div>
          <strong className="brand">Medize</strong>
          <span className="subtitle">Swasthya Setu · {t.tagline}</span>
        </div>
        <div className="lang" role="group" aria-label="Language">
          <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          <button aria-pressed={lang === 'hi'} onClick={() => setLang('hi')}>हिन्दी</button>
        </div>
      </header>

      <section className="controls" aria-label={t.filtersLabel}>
        <label className="field">
          <span>{t.state}</span>
          <select value={filters.state} onChange={(event) => update('state', event.target.value)}>
            <option value="">{t.all}</option>
            {sortedStates.map((s) => (
              <option key={s.code} value={s.code}>{lang === 'hi' ? s.nameHi : s.nameEn}</option>
            ))}
          </select>
        </label>
        <div className="chips" aria-label={t.state}>
          {QUICK_STATES.map((code) => (
            <button
              key={code}
              className={filters.state === code ? 'selected' : ''}
              aria-pressed={filters.state === code}
              onClick={() => update('state', filters.state === code ? '' : code)}
            >
              {stateName(code)}
            </button>
          ))}
        </div>

        <div className="field">
          <span>{t.facility}</span>
          <div className="chips">
            {FACILITY_TYPES.map((type) => (
              <button
                key={type}
                className={filters.type === type ? 'selected' : ''}
                aria-pressed={filters.type === type}
                onClick={() => update('type', filters.type === type ? '' : type)}
              >
                {facilityTypeLabel(type, lang, 'long')}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span>{t.scheme}</span>
          <div className="chips">
            {schemeChoices.map((code) => (
              <button
                key={code}
                className={filters.scheme === code ? 'selected' : ''}
                aria-pressed={filters.scheme === code}
                onClick={() => update('scheme', filters.scheme === code ? '' : code)}
              >
                {code === STATE_SCHEME_FILTER ? t.stateSchemes : code}
              </button>
            ))}
          </div>
        </div>

        <input
          className="search"
          aria-label={t.search}
          placeholder={t.search}
          value={filters.q}
          onChange={(event) => update('q', event.target.value)}
        />
        {hasActiveFilters(filters) && (
          <button className="clear" onClick={clearFilters}>{t.clear}</button>
        )}
      </section>

      <div className="emergency">
        <b>{t.emergency}</b>
        {EMERGENCY_NUMBERS.map((number) => (
          <a key={number} href={`tel:${number}`}>{number}</a>
        ))}
        <span className={`status status-${source}`}>{apiLabel}</span>
      </div>

      <form
        className="assist"
        aria-label={t.assistTitle}
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          askFromBar();
        }}
      >
        <b className="assist-title">✦ {t.assistTitle}</b>
        <input
          aria-label={t.assistLabel}
          aria-invalid={questionError}
          value={question}
          onChange={(event) => { setQuestion(event.target.value); setQuestionError(false); }}
          placeholder={t.assistPlaceholder}
        />
        <button className="primary" type="submit" disabled={assist?.status === 'loading' && assist.origin === 'bar'}>
          {t.askButton}
        </button>
        {questionError && <p className="field-error" role="alert">{t.askEmpty}</p>}
        <AssistPanel state={assist} origin="bar" lang={lang} />
      </form>

      <section className="results" aria-live="polite">
        {showingSchemes && (
          <>
            <h2>{t.schemesHeading} <small>{schemeCards.length}</small></h2>
            {schemeCards.length > 0 ? (
              <div className="grid">
                {schemeCards.map((scheme) => (
                  <article className="card" key={scheme.id}>
                    <h3>{titleOf(scheme)}</h3>
                    <div className="pills">
                      <span>{scheme.level === 'state' ? t.levelState : t.levelCentral}</span>
                      <span>{scheme.code}</span>
                      <span>{scheme.helpline ?? t.india}</span>
                    </div>
                    <button className="primary" onClick={() => openItem(scheme)}>{t.check}</button>
                  </article>
                ))}
              </div>
            ) : (
              <p className="muted">{t.noResults}</p>
            )}
          </>
        )}

        <h2>{t.facilitiesHeading} <small>{facilityTotal}</small></h2>
        <div className="grid">
          {facilities.map((facility) => {
            const codes = facility.schemeCodes;
            const schemeLabel = codes.length ? `${codes[0]}${codes.length > 1 ? ` +${codes.length - 1}` : ''}` : t.noSchemeLink;
            return (
              <article className="card" key={facility.id}>
                <h3>{titleOf(facility)}</h3>
                <div className="pills">
                  <span>{facilityTypeLabel(facility.facilityType, lang)}</span>
                  <span>{schemeLabel}</span>
                  <span>{facility.city ?? facility.district ?? (lang === 'hi' ? facility.stateNameHi : facility.stateNameEn)}</span>
                </div>
                <button className="primary" onClick={() => openItem(facility)}>{t.check}</button>
              </article>
            );
          })}
        </div>

        {facilityStatus === 'loading' && <p className="muted">{t.loading}</p>}
        {facilityStatus === 'error' && <p className="muted" role="alert">{t.loadError}</p>}
        {facilityStatus === 'idle' && facilities.length === 0 && <p className="muted">{t.noResults}</p>}
        {facilities.length > 0 && facilities.length < facilityTotal && (
          <div className="more">
            <p className="muted">{t.showing(facilities.length, facilityTotal)}</p>
            <button onClick={() => void loadMore()} disabled={facilityStatus === 'loading'}>{t.showMore}</button>
          </div>
        )}
      </section>

      {modal && (
        <DetailsDialog
          key={modal.id}
          item={modal}
          lang={lang}
          assist={assist}
          onAsk={askAboutItem}
          onClose={closeModal}
        />
      )}
    </main>
  );
}

