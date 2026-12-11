import { useEffect, useMemo, useState } from 'react';
import type { Lang } from '../lib/filters';

type Facility = [name: string, type: number, locality: string, source: number];
type District = [name: string, facilities: Facility[]];
type State = { code: string; name: string; count: number; districts: number };
type Directory = {
  types: string[];
  states: State[];
  sources: { id: string; label: string; url: string }[];
  keralaRetrieved: string;
};

const base = '/district-facilities';
const pageSize = 40;
const typeHindi: Record<string, string> = {
  'District Hospital': 'ज़िला अस्पताल', 'Sub-District Hospital': 'उप-ज़िला अस्पताल',
  'Taluk Hospital': 'तालुका अस्पताल', 'General Hospital': 'सामान्य अस्पताल',
  'Primary Health Centre': 'प्राथमिक स्वास्थ्य केंद्र (PHC)', 'Community Health Centre': 'सामुदायिक स्वास्थ्य केंद्र (CHC)',
  'Family Health Centre': 'परिवार स्वास्थ्य केंद्र (FHC)', 'Sub-centre': 'स्वास्थ्य उप-केंद्र',
  'Urban Health Centre': 'शहरी स्वास्थ्य केंद्र', 'Medical College Hospital': 'मेडिकल कॉलेज अस्पताल',
  'Dispensary': 'औषधालय', 'AYUSH dispensary': 'आयुष औषधालय', 'Other facility': 'अन्य केंद्र',
};

async function readJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(path, { signal });
  if (!response.ok || !response.headers.get('content-type')?.includes('json')) throw new Error('Directory unavailable');
  return response.json() as Promise<T>;
}

export default function DistrictFacilities({ lang }: { lang: Lang }) {
  const t = (en: string, hi: string) => lang === 'hi' ? hi : en;
  const [index, setIndex] = useState<Directory | null>(null);
  const [stateCode, setStateCode] = useState(() => new URLSearchParams(location.search).get('state')?.toUpperCase() ?? '');
  const [district, setDistrict] = useState(() => new URLSearchParams(location.search).get('district') ?? '');
  const [type, setType] = useState(() => new URLSearchParams(location.search).get('kind') ?? '');
  const [query, setQuery] = useState(() => new URLSearchParams(location.search).get('q') ?? '');
  const [localOnly, setLocalOnly] = useState(() => new URLSearchParams(location.search).get('source') === 'local');
  const [loaded, setLoaded] = useState<{ code: string; districts: District[] } | null>(null);
  const [indexError, setIndexError] = useState(false);
  const [stateError, setStateError] = useState('');
  const [retry, setRetry] = useState(0);
  const [limit, setLimit] = useState(pageSize);

  useEffect(() => {
    const controller = new AbortController();
    readJson<Directory>(base + '/index.json', controller.signal).then((data) => {
      if (!controller.signal.aborted) {
        setIndex(data);
        setIndexError(false);
      }
    }).catch(() => { if (!controller.signal.aborted) setIndexError(true); });
    return () => controller.abort();
  }, [retry]);

  const state = index?.states.find((item) => item.code === stateCode);
  const unavailable = Boolean(index && stateCode && !state);
  const districts = loaded?.code === stateCode ? loaded.districts : null;

  useEffect(() => {
    if (!state) return;
    const controller = new AbortController();
    readJson<District[]>(`${base}/${state.code}.json`, controller.signal).then((data) => {
      if (!controller.signal.aborted) {
        setLoaded({ code: state.code, districts: data });
        setStateError('');
      }
    }).catch(() => { if (!controller.signal.aborted) setStateError(state.code); });
    return () => controller.abort();
  }, [state, retry]);

  useEffect(() => {
    const url = new URL(location.href);
    if (stateCode) url.searchParams.set('state', stateCode);
    else url.searchParams.delete('state');
    if (district) url.searchParams.set('district', district);
    else url.searchParams.delete('district');
    if (type) url.searchParams.set('kind', type);
    else url.searchParams.delete('kind');
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    if (localOnly) url.searchParams.set('source', 'local');
    else url.searchParams.delete('source');
    history.replaceState(history.state, '', url);
  }, [stateCode, district, type, query, localOnly]);

  // NIN and HealthGIS do not carry per-record ownership. Local listings keep
  // their source identity and can be viewed independently.
  const isLocalSource = (source: number) => source !== 0 && source !== 2;
  const hasLocalListings = stateCode === 'KA' || stateCode === 'KL' || stateCode === 'LA';
  const onlyLocal = hasLocalListings && localOnly;
  const supportedDistrict = districts?.some(([name]) => name === district) ? district : '';
  const districtRows = useMemo(() => {
    return districts?.filter(([name]) => !supportedDistrict || name === supportedDistrict) ?? [];
  }, [districts, supportedDistrict]);

  const availableTypes = useMemo(() => {
    const ids = new Set<number>();
    for (const [, rows] of districtRows) {
      for (const [, kind, , source] of rows) if (!onlyLocal || isLocalSource(source)) ids.add(kind);
    }
    return [...ids].sort((a, b) => a - b);
  }, [districtRows, onlyLocal]);

  const activeType = availableTypes.some((id) => String(id) === type) ? type : '';
  const shortcuts = ['District Hospital', 'Taluk Hospital', 'Primary Health Centre', 'Community Health Centre', 'Sub-centre']
    .map((name) => index?.types.indexOf(name) ?? -1).filter((id) => availableTypes.includes(id));
  const search = query.trim().toLocaleLowerCase();
  const filtered = useMemo(() => districtRows.map(([name, rows]) => [
    name,
    rows.filter(([facility, kind, locality, source]) => (
      (!activeType || String(kind) === activeType) && (!onlyLocal || isLocalSource(source))
      && (!search || [name, facility, locality].some((part) => part.toLocaleLowerCase().includes(search)))
    )),
  ] as District).filter(([, rows]) => rows.length), [districtRows, search, activeType, onlyLocal]);

  const hospitalsFirst = (row: Facility) => {
    const name = index?.types[row[1]] ?? '';
    return /hospital/i.test(name) ? 0 : 1;
  };
  let remaining = limit;
  const total = filtered.reduce((sum, [, rows]) => sum + rows.length, 0);
  const visible: District[] = [];
  for (const [name, rows] of filtered) {
    if (!remaining) break;
    const slice = [...rows].sort((a, b) => hospitalsFirst(a) - hospitalsFirst(b)).slice(0, remaining);
    visible.push([name, slice]);
    remaining -= slice.length;
  }

  function typeName(id: number) {
    const name = index?.types[id] ?? '';
    return lang === 'hi' ? typeHindi[name] ?? name : name;
  }

  function changeState(code: string) {
    setStateCode(code);
    setDistrict('');
    setType('');
    setQuery('');
    setLocalOnly(false);
    setLimit(pageSize);
  }

  function clearFilters() {
    setDistrict('');
    setType('');
    setQuery('');
    setLocalOnly(false);
    setLimit(pageSize);
  }

  function retryLoad() {
    setIndexError(false);
    setStateError('');
    setRetry((value) => value + 1);
  }

  return (
    <main className="platform-content district-directory">
      <header className="workspace-title district-intro">
        <h1>{t('District health facilities', 'ज़िलावार स्वास्थ्य केंद्र')}</h1>
        {state && <div className="district-context">
          <strong>{state.name}{supportedDistrict && ` / ${supportedDistrict}`}</strong>
          <span>{t(`${state.districts} districts in this catalogue`, `इस सूची में ${state.districts} ज़िले`)}</span>
        </div>}
        <p>{t('Browse district and taluk hospitals, PHCs, CHCs, sub-centres and other health facilities by state and district.',
          'राज्य और ज़िले के अनुसार ज़िला और तालुका अस्पताल, PHC, CHC, उप-केंद्र और अन्य स्वास्थ्य केंद्र खोजें।')}</p>
      </header>

      <section className="workspace-sheet" aria-label={t('Facility filters', 'केंद्र खोज के फ़िल्टर')}>
        <div className="district-filters">
          <label>{t('State or union territory', 'राज्य या केंद्र शासित प्रदेश')}
            <select value={state ? stateCode : ''} onChange={(event) => changeState(event.target.value)}>
              <option value="">{t('Choose a state', 'राज्य चुनें')}</option>
              {index?.states.slice().sort((a, b) => a.name.localeCompare(b.name)).map((item) => (
                <option key={item.code} value={item.code}>{item.name}</option>
              ))}
            </select>
          </label>
          <label>{t('District', 'ज़िला')}
            <select disabled={!districts} value={supportedDistrict} onChange={(event) => {
              setDistrict(event.target.value); setType(''); setLimit(pageSize);
            }}>
              <option value="">{t('All listed districts', 'सूची के सभी ज़िले')}</option>
              {districts?.map(([name]) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label>{t('Facility type', 'केंद्र का प्रकार')}
            <select disabled={!districts} value={activeType} onChange={(event) => { setType(event.target.value); setLimit(pageSize); }}>
              <option value="">{t('All facility types', 'सभी प्रकार')}</option>
              {availableTypes.map((id) => <option key={id} value={id}>{typeName(id)}</option>)}
            </select>
          </label>
          <label>{t('Search facilities', 'स्वास्थ्य केंद्र खोजें')}
            <input disabled={!districts} value={query} onChange={(event) => { setQuery(event.target.value); setLimit(pageSize); }}
              placeholder={t('Name, locality or district', 'नाम, इलाका या ज़िला')} />
          </label>
        </div>
        {shortcuts.length > 0 && <div className="district-shortcuts" aria-label={t('Common facility types', 'प्रमुख केंद्र प्रकार')}>
          {shortcuts.map((id) => <button key={id} type="button" aria-pressed={activeType === String(id)} onClick={() => {
            setType(activeType === String(id) ? '' : String(id));
            setLimit(pageSize);
          }}>{typeName(id)}</button>)}
        </div>}
        {hasLocalListings && <label className="district-source-filter">
          <input type="checkbox" checked={localOnly} onChange={(event) => {
            setLocalOnly(event.target.checked); setType(''); setLimit(pageSize);
          }} /> {t('State or district published lists only', 'केवल राज्य या ज़िले द्वारा प्रकाशित सूचियाँ')}
        </label>}
        <details className="district-sources">
          <summary>{t('Sources and coverage', 'स्रोत और कवरेज')}</summary>
          <p>{t('These are published records, not a complete live census. The national snapshots do not identify the operator of each facility. Confirm operating hours, services and eligibility with the provider.',
            'ये प्रकाशित रिकॉर्ड हैं, पूरी लाइव सूची नहीं। राष्ट्रीय सूचियों में हर केंद्र का संचालक दर्ज नहीं है। समय, सेवाओं और पात्रता की पुष्टि सीधे केंद्र से करें।')}</p>
          {index?.sources.map((source) => <p key={source.id}><a href={source.url}>{source.label}</a></p>)}
          <p><a href="https://bengaluruurban.nic.in/en/healthdept/">{t('Bengaluru Urban district health department', 'बेंगलुरु शहरी ज़िला स्वास्थ्य विभाग')}</a></p>
        </details>
      </section>

      {indexError || (stateCode && stateError === stateCode) ? (
        <p role="alert">{t('Could not load the directory.', 'निर्देशिका लोड नहीं हुई।')} <button onClick={retryLoad}>{t('Try again', 'फिर कोशिश करें')}</button></p>
      ) : !index || (state && !districts) ? (
        <p role="status">{t('Loading facilities…', 'स्वास्थ्य केंद्र लोड हो रहे हैं…')}</p>
      ) : unavailable ? (
        <p role="status">{t('This state or territory has no records in the current sources. Choose another state above.', 'मौजूदा स्रोतों में इस राज्य या केंद्र शासित प्रदेश के रिकॉर्ड नहीं हैं। ऊपर दूसरा राज्य चुनें।')}</p>
      ) : !state ? (
        <p>{t('Choose a state to browse its district listings.', 'ज़िलों की सूची देखने के लिए राज्य चुनें।')}</p>
      ) : (
        <section aria-label={t('Directory results', 'निर्देशिका के नतीजे')}>
          <div className="district-result-bar"><p role="status">{t(`${total.toLocaleString('en-IN')} matching records in ${state.name}`,
            `${state.name} में ${total.toLocaleString('hi-IN')} मेल खाते रिकॉर्ड`)}</p>
          {(district || type || query || onlyLocal) && <button type="button" onClick={clearFilters}>{t('Clear filters', 'फ़िल्टर हटाएँ')}</button>}
          </div>
          {!!district && !supportedDistrict && <p>{t('That district is absent from this snapshot. Showing all listed districts.', 'वह ज़िला इस सूची में नहीं है। सूची के सभी ज़िले दिखाए जा रहे हैं।')}</p>}
          {!total && <p>{t('No matching facilities. Try a different district, type or search.', 'कोई केंद्र नहीं मिला। दूसरा ज़िला, प्रकार या खोज आज़माएँ।')}</p>}
          {visible.map(([name, rows]) => (
            <section className="district-result" key={name}>
              <h2>{name}</h2>
              <ul className="district-list">{rows.map(([facility, kind, locality, source]) => (
                <li key={JSON.stringify([facility, kind, locality, source])}>
                  <span className="district-kind">{typeName(kind)}</span>
                  <h3>{facility}</h3>
                  {locality && <p>{locality}</p>}
                  <div className="district-card-links">
                    <a href={index.sources[source]?.url}>{index.sources[source]?.label}</a>
                    <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([facility, locality, name, state.name, 'India'].filter(Boolean).join(', '))}`}
                      aria-label={t(`Search maps for ${facility}`, `${facility} को नक्शे में खोजें`)}>{t('Search maps ↗', 'नक्शे में खोजें ↗')}</a>
                  </div>
                </li>
              ))}</ul>
            </section>
          ))}
          {total > limit && <button onClick={() => setLimit((count) => count + pageSize)}>{t('Show more facilities', 'और केंद्र दिखाएँ')}</button>}
        </section>
      )}
    </main>
  );
}
