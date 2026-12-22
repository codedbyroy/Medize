import { MapPin, Building2, ShieldCheck, Phone, FileText } from 'lucide-react';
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
  schemeScopeOf,
  serializeFilters,
  stateSchemeCodes,
  type Filters,
  type Lang,
} from './lib/filters';
import { cityLabel, facilityTypeLabel, schemeDisplayCode, ui } from './i18n/strings';
import { navigate } from './lib/router';
import { PhoneIcon, ChevronDownIcon } from './components/Icons';
import { callableNumber } from './lib/links';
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

/**
 * The single call to action on a compact card. A helpline is actionable, so it
 * dials its verified number; everything else opens the details dialog.
 */
function CardAction({ facility, label, callLabel, onOpen, lang }: {
  facility: Facility;
  lang: Lang;
  label: string;
  callLabel: (number: string) => string;
  onOpen: () => void;
}) {
  const number = callableNumber(facility);
  if (facility.facilityType === 'helpline' && number) {
    return (
      <a className="primary cta" href={`tel:${number}`} data-tip={callLabel(number)} title={callLabel(number)} aria-label={`${callLabel(number)} — ${lang === 'hi' ? facility.nameHi : facility.nameEn}`}>
        <PhoneIcon /> {callLabel(number)}
      </a>
    );
  }
  return <button className="primary" onClick={onOpen} data-tip={label} title={label} aria-label={label}>{label}</button>;
}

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

export default function App({ initialLang }: { initialLang?: Lang } = {}) {
  const [filters, setFilters] = useState<Filters>(() => ({ ...parseFilters(location.search), ...(initialLang ? { lang: initialLang } : {}) }));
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
  const [allowExternal, setAllowExternal] = useState(false);
  const [recentAnswers, setRecentAnswers] = useState<Array<{ question: string; response: NonNullable<Extract<AssistState, { status: 'done' }>['response']> }>>([]);
  const [lastQuestion, setLastQuestion] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const [barRequest, setBarRequest] = useState<AssistRequest | null>(null);
  // Mobile-only disclosure: secondary filters and the AI helper stay collapsed so
  // the state picker and the first result card are visible without scrolling.
  const [resultView, setResultView] = useState<'schemes' | 'facilities'>(() => { const f = parseFilters(location.search); return f.type || f.q ? 'facilities' : 'schemes'; });
  const [moreOpen, setMoreOpen] = useState(false);
  const [assistOpen, setAssistOpen] = useState(() => location.hash === '#eligibility-helper');

  const lang = filters.lang;
  const t = ui[lang];
  const debouncedQ = useDebounced(filters.q, 250);
  const effectiveQ = filters.q === '' ? '' : debouncedQ;
  // Only the fields that change the result set drive fetches (not `lang`).
  const criteria = useMemo<Filters>(
    () => ({ ...filters, q: effectiveQ }),
    [filters.state, filters.type, filters.scheme, effectiveQ], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const criteriaKey = JSON.stringify([criteria.state, criteria.type, criteria.scheme, criteria.q]);
  const criteriaKeyRef = useRef(criteriaKey);
  criteriaKeyRef.current = criteriaKey;

  const update = (key: 'state' | 'type' | 'scheme' | 'q', value: string) => { if ((key === 'type' || key === 'q') && value) setResultView('facilities'); setFilters((f) => ({ ...f, [key]: value })); };
  const clearFilters = () => setFilters((f) => ({ ...f, state: '', type: '', scheme: '', q: '' }));

  useEffect(() => {
    if (initialLang) setFilters((f) => ({ ...f, lang: initialLang }));
  }, [initialLang]);

  // ---- URL sync: filters <-> query string -------------------------------
  useEffect(() => {
    const onPopState = () => { const params = new URLSearchParams(location.search); const restored = parseFilters(location.search); setFilters({ ...restored, ...(!params.has('lang') && initialLang ? { lang: initialLang } : {}) }); setResultView(restored.type || restored.q ? 'facilities' : 'schemes'); if (!params.has('item')) setModal(null); };
    addEventListener('popstate', onPopState);
    addEventListener('medize:navigate', onPopState);
    return () => { removeEventListener('popstate', onPopState); removeEventListener('medize:navigate', onPopState); };
  }, [initialLang]);

  useEffect(() => {
    const params = new URLSearchParams(serializeFilters(filters));
    const item = new URLSearchParams(location.search).get('item');
    if (item) params.set('item', item);
    const query = params.toString();
    // `location.pathname` can be an empty string on some file-served origins, so
    // normalise it before handing the URL to history.replaceState.
    const base = location.pathname || '/';
    const next = `${base}${query ? `?${query}` : ''}${location.hash}`;
    if (next !== `${base}${location.search}${location.hash}`) history.replaceState(null, '', next);
  }, [filters]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (location.hash === '#eligibility-helper') {
      document.getElementById('eligibility-helper')?.scrollIntoView();
    }
  }, []);

  // ---- Data source: live Worker API, or the offline catalogue ------------
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let liveReady = false;
    const loadLive = async () => {
      const health = await getHealth(signal);
      if (!health.ok || health.db !== 'ready') throw new ApiError('database unavailable', 503);
      const [schemeList, stateList] = await Promise.all([getSchemes(signal), getStates(signal)]);
      if (!schemeList.length) throw new ApiError('empty catalogue', 503);
      if (signal.aborted) return;
      liveReady = true;
      setSchemes(schemeList);
      setStates(stateList.filter((s) => s.code !== 'IN').map((s) => ({ code: s.code, nameEn: s.nameEn, nameHi: s.nameHi })));
      setSource('live');
    };
    void import('./data/catalog').then((offline) => { if (!signal.aborted && !liveReady) { setCatalogue(offline); setSchemes((current) => current.length ? current : offline.fallbackSchemes); setStates((current) => current.length ? current : offline.fallbackStates); setFacilities(offlineFacilities(offline, criteria).slice(0, PAGE_SIZE)); setFacilityTotal(offlineFacilities(offline, criteria).length); } });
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
    if (source === 'checking' && !catalogue) return;
    if (source === 'offline' || source === 'checking') {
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
    const pending: AssistState = { origin, status: 'loading' };
    setAssist(pending);
    try {
      const response = await askAssist(request);
      setAssist((previous) => previous === pending ? { origin, status: 'done', response } : previous);
    } catch {
      const catalog = await import('./data/catalog');
      const scheme = catalog.fallbackSchemes.find((item) => request.schemeCode && item.code === request.schemeCode);
      const facility = catalog.fallbackFacilities.find((item) => request.state && item.stateCode === request.state && (!request.type || item.facilityType === request.type));
      const response = {
        answerEn: [scheme && `${scheme.nameEn}: ${scheme.eligibilityEn}`, facility && `Listed facility: ${facility.nameEn}.`, 'Confirm eligibility, availability and documents with the provider or official scheme.'].filter(Boolean).join(' '),
        answerHi: [scheme && `${scheme.nameHi}: ${scheme.eligibilityHi}`, facility && `सूची में केंद्र: ${facility.nameHi}।`, 'पात्रता, उपलब्धता और दस्तावेज़ की पुष्टि केंद्र या आधिकारिक योजना से करें।'].filter(Boolean).join(' '),
        providerUsed: null, fallbackUsed: true, matchedSchemes: scheme ? [scheme.code] : [], matchedFacilities: facility ? [facility.id] : [],
      };
      setAssist((previous) => previous === pending ? { origin, status: 'done', response } : previous);
    }
  }, []);

  const askFromBar = (value = question, sendExternally = allowExternal) => {
    const trimmed = value.trim();
    if (!trimmed) {
      setQuestionError(true);
      return;
    }
    setQuestionError(false);
    setLastQuestion(trimmed);
    setCopyStatus('');
    const request = { ...buildAssistRequest({
      question: trimmed,
      lang,
      state: filters.state,
      type: filters.type,
      schemeCode: schemeCodeOf(filters),
      schemeScope: schemeScopeOf(filters),
    }), allowExternal: sendExternally };
    setBarRequest(request);
    void runAssist('bar', request);
  };

  useEffect(() => {
    if (assist?.origin !== 'bar' || assist.status !== 'done' || !lastQuestion) return;
    setRecentAnswers((previous) => [{ question: lastQuestion, response: assist.response }, ...previous].slice(0, 5));
  }, [assist, lastQuestion]);

  const prompts = lang === 'hi'
    ? ['PM-JAY के लिए कौन से दस्तावेज़ चाहिए?', 'ECHS के लिए पात्रता क्या है?']
    : ['What documents are needed for PM-JAY?', 'Who can use ECHS?'];
  const answerText = (response: Extract<AssistState, { status: 'done' }>['response']) =>
    lang === 'hi' ? response.answerHi : response.answerEn;
  async function copyAnswer(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(lang === 'hi' ? 'उत्तर कॉपी हो गया।' : 'Answer copied.');
    } catch {
      setCopyStatus(lang === 'hi' ? 'कॉपी नहीं हुआ।' : 'Copy failed.');
    }
  }

  const askAboutItem = (item: DetailItem) => {
    // The active state filter always wins: a national scheme (ECHS, CGHS, ESIC,
    // PM-JAY) has no state of its own, and answering with a facility from another
    // state is exactly the failure this context prevents.
    const activeState = filters.state || undefined;
    const request = isFacility(item)
      ? buildAssistRequest({
        question: lang === 'hi' ? `${item.nameHi} के लिए पात्रता और दस्तावेज़` : `Eligibility and documents for ${item.nameEn}`,
        lang,
        state: activeState ?? item.stateCode,
        type: item.facilityType,
        schemeCode: item.schemeCodes[0],
      })
      : buildAssistRequest({
        question: lang === 'hi' ? `${item.nameHi} के लिए पात्रता, दस्तावेज़ और कवरेज` : `Eligibility, documents and coverage for ${item.nameEn} (${item.code})`,
        lang,
        state: activeState ?? item.stateCode ?? undefined,
        schemeCode: item.code,
        schemeScope: schemeScopeOf(filters),
      });
    void runAssist('modal', { ...request, allowExternal: false });
  };

  useEffect(() => {
    let cancelled = false;
    let request = 0;
    const syncItem = () => {
      const current = ++request;
      const id = new URLSearchParams(location.search).get('item');
      const found = id && [...schemes, ...facilities].find((item) => item.id === id);
      const fallback = id && [...(catalogue?.fallbackSchemes ?? []), ...(catalogue?.fallbackFacilities ?? [])].find((item) => item.id === id);
      if (found || !id || source !== 'live') { setModal(found || fallback || null); return; }
      setModal(null);
      fetch('/api/facilities/' + encodeURIComponent(id))
        .then((response) => { if (!response.ok) throw new Error('Facility fetch failed'); return response.json(); })
        .then((item: Facility | null) => { if (!cancelled && current === request && new URLSearchParams(location.search).get('item') === id) setModal(item); })
        .catch(() => { if (!cancelled && current === request && new URLSearchParams(location.search).get('item') === id) setModal(fallback || null); });
    };
    syncItem();
    addEventListener('popstate', syncItem);
    addEventListener('medize:navigate', syncItem);
    return () => { cancelled = true; removeEventListener('popstate', syncItem); removeEventListener('medize:navigate', syncItem); };
  }, [schemes, facilities, catalogue, source]);

  const openItem = (item: DetailItem) => {
    setAssist((previous) => (previous?.origin === 'modal' ? null : previous));
    const url = new URL(location.href); url.searchParams.set('item', item.id); history.pushState(null, '', url);
    setModal(item);
  };
  const closeModal = useCallback(() => {
    const url = new URL(location.href); url.searchParams.delete('item'); history.replaceState(null, '', url);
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
  const showingSchemes = resultView === 'schemes';

  return (
    <main className="shell">
      <div aria-label={t.languageGroup}>
        <h1>{t.catalogueHeading}</h1>
        <span className={`status status-${source}`}>{apiLabel}</span>
        <p className="district-directory-link"><a href={`/facilities?lang=${lang}${filters.state ? `&state=${encodeURIComponent(filters.state)}` : ''}`} onClick={(event) => { event.preventDefault(); navigate(event.currentTarget.getAttribute('href')!); }}>{t.districtLink} →</a></p>
      </div>

      <section className="controls" aria-label={t.filtersLabel}>
        <div className="search-row">
          <input
            className="search"
            aria-label={t.search}
            placeholder={t.search}
            value={filters.q}
            onChange={(event) => update('q', event.target.value)}
          />

          <button type="button" className="primary" onClick={() => document.querySelector<HTMLElement>('.catalogue-tabs')?.scrollIntoView({ behavior: "smooth" })}>{lang === "hi" ? "खोजें" : "Search"}</button>
        <button
          type="button"
          className="more-toggle" data-tip={moreOpen ? t.fewerFilters : t.moreFilters} title={moreOpen ? t.fewerFilters : t.moreFilters}
          aria-expanded={moreOpen}
          aria-controls="advanced-filters"
          onClick={() => setMoreOpen((open) => !open)}
        >
          {moreOpen ? t.fewerFilters : `${t.moreFilters}${[filters.state, filters.type, filters.scheme].filter(Boolean).length ? ` (${[filters.state, filters.type, filters.scheme].filter(Boolean).length})` : ''}`} <ChevronDownIcon />
        </button>

        </div>
        <div id="advanced-filters" className={moreOpen ? 'advanced open' : 'advanced'}>
        <label className="field">
          <span>{t.state}</span>
          <select aria-label={t.state} value={filters.state} onChange={(event) => update('state', event.target.value)}>
            <option value="">{t.all}</option>
            {sortedStates.map((s) => (
              <option key={s.code} value={s.code}>{lang === 'hi' ? s.nameHi : s.nameEn}</option>
            ))}
          </select>
        </label>

        {/* Facility type stays visible on every viewport: it is a one-tap picker. */}
        <div className="field facility-field">
          <span>{t.facility}</span>
          <div className="chips">
            {FACILITY_TYPES.map((type) => (
              <button
                key={type}
                className={filters.type === type ? 'selected' : ''}
                aria-pressed={filters.type === type}
                aria-label={facilityTypeLabel(type, lang, 'long')}
                onClick={() => update('type', filters.type === type ? '' : type)}
              >
                <span className="long-label">{facilityTypeLabel(type, lang, 'long')}</span>
                <span className="short-label">{facilityTypeLabel(type, lang, 'short')}</span>
              </button>
            ))}
          </div>
        </div>

          <span>{t.popularStates}</span>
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
            <span>{t.scheme}</span>
            <div className="chips">
              {schemeChoices.map((code) => (
                <button
                  key={code}
                  className={filters.scheme === code ? 'selected' : ''}
                  aria-pressed={filters.scheme === code}
                  onClick={() => update('scheme', filters.scheme === code ? '' : code)}
                >
                  {code === STATE_SCHEME_FILTER ? t.stateSchemes : schemeDisplayCode(code)}
                </button>
              ))}
            </div>
          </div>


        </div>
        {(hasActiveFilters(filters) || (source !== 'checking' && facilityTotal === 0)) && <button className="clear" onClick={clearFilters} data-tip={t.clear} title={t.clear}>{t.clear}</button>}
      </section>

      <div className="emergency">
        <b>{t.emergency}</b>
        {EMERGENCY_NUMBERS.map((number) => (
          <a key={number} href={`tel:${number}`}>{number} {({ "108": t.ambulanceLabel, "112": t.emergencyLabel, "104": t.adviceLabel, "14555": t.pmjayLabel } as Record<string, string>)[number]}</a>
        ))}
      </div>

      <form
        id="eligibility-helper"
        className={assistOpen ? 'assist open' : 'assist'}
        aria-label={t.assistTitle}
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          setAssistOpen(true);
          askFromBar();
        }}
      >
        <button
          type="button"
          className="assist-toggle" data-tip={t.assistTitle} title={t.assistTitle} style={{ display: "block" }}
          aria-expanded={assistOpen}
          aria-controls="assist-fields"
          onClick={() => setAssistOpen((open) => !open)}
        >
          <FileText aria-label={t.assistTitle}><title>{t.assistTitle}</title></FileText> {t.assistTitle} <ChevronDownIcon />
        </button>
        
        <div className="assist-fields" id="assist-fields" hidden={!assistOpen} style={{ display: assistOpen ? undefined : "none" }}>
          <p className="assist-privacy" id="assist-privacy">{t.assistPrivacy}</p>
          <input
            type="text"
            maxLength={2000}
            aria-describedby={questionError ? 'assist-privacy assist-error' : 'assist-privacy'}
            aria-label={t.assistLabel}
            aria-invalid={questionError}
            value={question}
            onChange={(event) => {
              setQuestion(event.target.value);
              setQuestionError(false);
              setAllowExternal(false);
            }}
            placeholder={t.assistPlaceholder}
          />
          <label className="assist-opt-in">
            <input type="checkbox" checked={allowExternal} onChange={(event) => setAllowExternal(event.target.checked)} />
            {t.assistOptIn}
          </label>
          <details><summary>{t.providersNote.split(":")[0]}</summary>{t.providersNote}</details>
          <button className="primary ask-submit" data-tip={t.askButton} title={t.askButton} type="submit" disabled={assist?.status === 'loading' && assist.origin === 'bar'}>
            {t.askButton}
          </button>
          {questionError && <p className="field-error" id="assist-error" role="alert">{t.askEmpty}</p>}
          <div className="assistant-extras">
            {prompts.map((prompt) => <button type="button" key={prompt} disabled={assist?.status === 'loading'} onClick={() => {
              setQuestion(prompt);
              setAllowExternal(false);
              askFromBar(prompt, false);
            }}>{prompt}</button>)}
          </div>
          <AssistPanel state={assist} origin="bar" lang={lang} onRetry={() => barRequest && void runAssist("bar", barRequest)} />
          {assist?.origin === 'bar' && assist.status === 'done' && <div className="assistant-extras">
            <button type="button" onClick={() => void copyAnswer(answerText(assist.response))} data-tip={lang === 'hi' ? 'उत्तर कॉपी करें' : 'Copy answer'} title={lang === 'hi' ? 'उत्तर कॉपी करें' : 'Copy answer'}>{lang === 'hi' ? 'उत्तर कॉपी करें' : 'Copy answer'}</button>
            {barRequest && <button type="button" onClick={() => {
              setCopyStatus('');
              void runAssist('bar', { ...barRequest, allowExternal: false });
            }}>{lang === 'hi' ? 'सूची से फिर पूछें' : 'Ask the catalogue again'}</button>}
            <span role="status">{copyStatus}</span>
          </div>}
          {!!recentAnswers.length && <details className="assistant-history">
            <summary>{lang === 'hi' ? 'इस सत्र के उत्तर' : 'Answers from this session'}</summary>
            {recentAnswers.map(({ question: asked, response }, index) => <details key={index}><summary>{asked}</summary><p>{answerText(response)}</p></details>)}
          </details>}
        </div>
      </form>

      {source === 'checking' && <p role="status">{t.loading}</p>}
      <div className="catalogue-tabs" aria-label={t.filtersLabel}>
        <button type="button" aria-pressed={showingSchemes} title={t.schemesHeading} aria-label={t.schemesHeading} onClick={() => setResultView('schemes')}>{t.schemesHeading} ({schemeCards.length})</button>
        <button type="button" aria-pressed={!showingSchemes} title={t.facilitiesHeading} aria-label={t.facilitiesHeading} onClick={() => setResultView('facilities')}>{t.facilitiesHeading} ({facilityTotal})</button>
      </div>
      <section className="results" aria-live="polite">
        {showingSchemes && (
          <>
            <h2>{t.schemesHeading} <small>{schemeCards.length}</small></h2>
            {schemeCards.length > 0 ? (
              <div className="grid">
                {schemeCards.map((scheme) => (
                  <article className="card" key={scheme.id}>
                    <header className="card-header"><span className="card-category">{scheme.level === 'state' ? t.levelState : t.levelCentral}</span><span className="card-icon"><ShieldCheck aria-label="Scheme"><title>Scheme</title></ShieldCheck></span><h3>{titleOf(scheme)}</h3><small>{schemeDisplayCode(scheme.code)}</small></header>
                    <div className="card-body"><div className="card-rows">
                      <span><MapPin aria-label="Location"><title>Location</title></MapPin><strong>Location:</strong> {scheme.stateCode || t.india}</span>
                      <span><Building2 aria-label="Type"><title>Type</title></Building2><strong>Type:</strong> {scheme.level === 'state' ? t.levelState : t.levelCentral}</span>
                      <span><ShieldCheck aria-label="Scheme"><title>Scheme</title></ShieldCheck><strong>Scheme:</strong> {schemeDisplayCode(scheme.code)}</span>
                      <span><Phone aria-label="Helpline"><title>Helpline</title></Phone><strong>Helpline:</strong> {scheme.helpline || '—'}</span>
                      <p className="card-summary">{lang === 'hi' ? scheme.coverageHi : scheme.coverageEn}</p>
                    </div></div>
                    <footer className="card-footer"><small>{schemeDisplayCode(scheme.code)}</small><button className="primary" onClick={() => openItem(scheme)} data-tip={t.check} title={t.check} aria-label={t.check}>{t.check}</button></footer>
                  </article>
                ))}
              </div>
            ) : (
              <p className="muted">{lang === 'hi' ? 'कोई मेल खाती योजना नहीं मिली। कोई फ़िल्टर हटाकर देखें।' : 'No matching schemes. Try clearing a filter.'}</p>
            )}
          </>
        )}

        {!showingSchemes && <>
        <h2>{t.facilitiesHeading} <small>{facilityTotal}</small></h2>
        <div className="grid">
          {facilities.map((facility) => {
            const codes = facility.schemeCodes;
            const schemeLabel = codes.length ? `${schemeDisplayCode(codes[0])}${codes.length > 1 ? ` +${codes.length - 1}` : ''}` : t.noSchemeLink;
            return (
              <article className="card" key={facility.id}>
                <header className="card-header"><span className="card-category">{facilityTypeLabel(facility.facilityType, lang)}</span><span className="card-icon"><Building2 aria-label="Facility"><title>Facility</title></Building2></span><h3>{titleOf(facility)}</h3><small>{facility.district || (lang === 'hi' ? facility.stateNameHi : facility.stateNameEn)}</small></header>
                <div className="card-body"><div className="card-rows">
                  <span><MapPin aria-label="Location"><title>Location</title></MapPin><strong>Location:</strong> {cityLabel(facility.city, lang) || facility.district || facility.stateCode}</span>
                  <span><Building2 aria-label="Type"><title>Type</title></Building2><strong>Type:</strong> {facilityTypeLabel(facility.facilityType, lang)}</span>
                  <span><ShieldCheck aria-label="Schemes"><title>Schemes</title></ShieldCheck><strong>Schemes:</strong> {schemeLabel}</span>
                  <span><Phone aria-label="Helpline"><title>Helpline</title></Phone><strong>Helpline:</strong> {facility.helpline || facility.phone || '—'}</span>
                  <p className="card-summary">{lang === 'hi' ? facility.addressHi : facility.addressEn}</p>
                </div></div>
                <footer className="card-footer"><small>{facility.stateCode}</small><CardAction
                  facility={facility}
                  lang={lang}
                  label={t.check}
                  callLabel={t.helplineCall}
                  onOpen={() => openItem(facility)}
                /></footer>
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
            <button onClick={() => void loadMore()} data-tip={t.showMore} title={t.showMore} disabled={facilityStatus === 'loading'}>{t.showMore}</button>
          </div>
        )}
        </>}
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

