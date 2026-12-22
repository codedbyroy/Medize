import { Building2, MapPin, ShieldCheck, Phone, Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Lang } from '../lib/filters';
import { navigate } from '../lib/router';
import { ChevronDownIcon } from '../components/Icons';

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

Object.assign(typeHindi, {
  '100-500 Bedded Hospital': '१००–५०० बिस्तरों वाला अस्पताल', '<100 Bedded Hospital': '१०० से कम बिस्तरों वाला अस्पताल',
  '>500 Bedded Hospital': '५०० से अधिक बिस्तरों वाला अस्पताल', 'Block Family Health Centre': 'खंड परिवार स्वास्थ्य केंद्र',
  'District TB Centre': 'ज़िला क्षय रोग केंद्र', 'Empanelled Diagnostic Centre': 'सूचीबद्ध निदान केंद्र',
  'Government Dispensary': 'सरकारी औषधालय', 'M&CW Center': 'मातृ एवं शिशु कल्याण केंद्र',
  'Maternity Home': 'प्रसूति गृह', 'Post Partum Unit': 'प्रसवोत्तर इकाई', 'Public Health Laboratory': 'जन स्वास्थ्य प्रयोगशाला',
  'Referral Hospital': 'रेफरल अस्पताल', 'Specialty Hospital': 'विशेषज्ञ अस्पताल',
  'Specialty Hospital - Child Development': 'विशेषज्ञ अस्पताल - बाल विकास',
  'Specialty Hospital - Pulmonary Medicine': 'विशेषज्ञ अस्पताल - फुफ्फुसीय चिकित्सा',
  'Specialty Hospital - Tribal': 'विशेषज्ञ अस्पताल - जनजातीय',
  'Specialty Hospital - Women Children': 'विशेषज्ञ अस्पताल - महिला एवं बाल',
  'Taluk Headquarters Hospital': 'तालुका मुख्यालय अस्पताल', 'Urban Community Health Centre': 'शहरी सामुदायिक स्वास्थ्य केंद्र',
  'Urban Health Post': 'शहरी स्वास्थ्य चौकी', 'Urban Health Wellness Centre': 'शहरी स्वास्थ्य एवं आरोग्य केंद्र',
  'Urban Primary Health Centre': 'शहरी प्राथमिक स्वास्थ्य केंद्र', 'Women Hospital': 'महिला अस्पताल',
});
const stateHindi: Record<string, string> = {
  AN: 'अंडमान और निकोबार द्वीपसमूह', AP: 'आंध्र प्रदेश', AR: 'अरुणाचल प्रदेश', AS: 'असम', BR: 'बिहार',
  CG: 'छत्तीसगढ़', CH: 'चंडीगढ़', DH: 'दादरा और नगर हवेली और दमन और दीव', DL: 'दिल्ली', GA: 'गोवा',
  GJ: 'गुजरात', HP: 'हिमाचल प्रदेश', HR: 'हरियाणा', JH: 'झारखंड', JK: 'जम्मू और कश्मीर', KA: 'कर्नाटक',
  KL: 'केरल', LA: 'लद्दाख', LD: 'लक्षद्वीप', MH: 'महाराष्ट्र', ML: 'मेघालय', MN: 'मणिपुर',
  MP: 'मध्य प्रदेश', MZ: 'मिज़ोरम', NL: 'नागालैंड', OD: 'ओडिशा', PB: 'पंजाब', PY: 'पुदुचेरी',
  RJ: 'राजस्थान', SK: 'सिक्किम', TN: 'तमिलनाडु', TR: 'त्रिपुरा', TS: 'तेलंगाना', UK: 'उत्तराखंड',
  UP: 'उत्तर प्रदेश', WB: 'पश्चिम बंगाल',
};
const categories = [
  ['All', 'सभी'], ['Hospitals', 'अस्पताल'], ['PHC / CHC', 'प्राथमिक / सामुदायिक केंद्र'],
  ['Sub-centres', 'उप-केंद्र'], ['Urban / Dispensary', 'शहरी / औषधालय'], ['Specialty / Lab', 'विशेषज्ञ / प्रयोगशाला'],
] as const;
function categoryFor(name: string): number {
  if (/specialty|laboratory|diagnostic|TB Centre/i.test(name)) return 5;
  if (/urban|dispensary/i.test(name)) return 4;
  if (/sub-centre/i.test(name)) return 3;
  if (/health centre/i.test(name)) return 2;
  return 1;
}
function formatFacilityName(raw: string): string {
  if (raw !== raw.toUpperCase()) return raw;
  const acronyms = new Set(['PHC', 'CHC', 'UPHC', 'UCHC', 'FHC', 'ESIC', 'AIIMS', 'GMC', 'TB', 'AYUSH', 'M&CW']);
  return raw.split(/(\s+)/).map((word) => {
    if (word === 'TH') return 'Taluk Hospital';
    if (word === 'DH') return 'District Hospital';
    if (acronyms.has(word)) return word;
    return word.toLowerCase().replace(/(^|[^a-z])([a-z])/g, (_, prefix: string, letter: string) => prefix + letter.toUpperCase());
  }).join('');
}

async function readJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(path, { signal });
  if (!response.ok || !response.headers.get('content-type')?.includes('json')) throw new Error('Directory unavailable');
  return response.json() as Promise<T>;
}

export default function DistrictFacilities({ lang }: { lang: Lang }) {
  const t = (en: string, hi: string) => lang === 'hi' ? hi : en;
  const [index, setIndex] = useState<Directory | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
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
  const [category, setCategory] = useState(0);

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
      (!activeType || String(kind) === activeType) && (!category || categoryFor(index?.types[kind] ?? '') === category) && (!onlyLocal || isLocalSource(source))
      && (!search || [name, facility, locality].some((part) => part.toLocaleLowerCase().includes(search)))
    )),
  ] as District).filter(([, rows]) => rows.length), [districtRows, search, activeType, onlyLocal, category, index]);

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
    return lang === 'hi' ? typeHindi[name] ?? name : name.replace('<100 Bedded Hospital', 'Fewer than 100 beds');
  }

  function changeState(code: string) {
    setStateCode(code);
    setCategory(0);
    setDistrict('');
    setType('');
    setQuery('');
    setLocalOnly(false);
    setLimit(pageSize);
  }

  function clearFilters() {
    setCategory(0);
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
          <strong>{lang === 'hi' ? stateHindi[state.code] : state.name}{supportedDistrict && ` / ${supportedDistrict}`}</strong>
          <span>{t(`${state.districts} districts in this catalogue`, `इस सूची में ${state.districts} ज़िले`)}</span>
        </div>}
        <p>{t('Browse district and taluk hospitals, PHCs, CHCs, sub-centres and other health facilities by state and district.',
          'राज्य और ज़िले के अनुसार ज़िला और तालुका अस्पताल, PHC, CHC, उप-केंद्र और अन्य स्वास्थ्य केंद्र खोजें।')}</p>
      </header>

      <p>{t('166,960 facilities · 653 districts · 36 states & UTs', '१,६६,९६० स्वास्थ्य केंद्र · ६५३ ज़िले · ३६ राज्य और केंद्र शासित प्रदेश')}</p>
      {state && <button type="button" onClick={() => navigate(`/catalogue?lang=${lang}&state=${stateCode}`)} data-tip={t('Browse schemes for this state', 'इस राज्य की योजनाएँ देखें')} title={t('Browse schemes for this state', 'इस राज्य की योजनाएँ देखें')}>{t('Browse schemes for this state', 'इस राज्य की योजनाएँ देखें')}</button>}
      <section className="workspace-sheet" aria-label={t('Facility filters', 'केंद्र खोज के फ़िल्टर')}>
        <div className="search-row">
          <input aria-label={t('Search facilities', 'स्वास्थ्य केंद्र खोजें')} disabled={!districts} value={query} onChange={(event) => { setQuery(event.target.value); setLimit(pageSize); }} placeholder={t('Name, locality or district', 'नाम, इलाका या ज़िला')} />
          <button type="button" className="primary" onClick={() => document.querySelector<HTMLElement>('.district-result-bar')?.scrollIntoView({ behavior: 'smooth' })}><Search aria-label={t('Search', 'खोजें')}><title>{t('Search', 'खोजें')}</title></Search> {t('Search', 'खोजें')}</button>
          <button type="button" aria-expanded={filtersOpen} aria-controls="district-filter-panel" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal aria-label={t('Filters', 'फ़िल्टर')}><title>{t('Filters', 'फ़िल्टर')}</title></SlidersHorizontal> {t('Filters', 'फ़िल्टर')} {[stateCode, district, type, localOnly || category].filter(Boolean).length || ''}</button>
        </div>
        <div id="district-filter-panel" hidden={!filtersOpen}>
      <div className="district-shortcuts" aria-label={t('Quick-pick states', 'राज्य चुनें')}>
        {['KA', 'MH', 'UP', 'TN', 'RJ', 'DL'].map((code) => <button key={code} type="button" data-tip={lang === 'hi' ? stateHindi[code] : index?.states.find((item) => item.code === code)?.name ?? code} title={lang === 'hi' ? stateHindi[code] : index?.states.find((item) => item.code === code)?.name ?? code} aria-pressed={stateCode === code} onClick={() => changeState(code)}>{lang === 'hi' ? stateHindi[code] : index?.states.find((item) => item.code === code)?.name ?? code}</button>)}
      </div>
        <div className="district-filters">
          <label>{t('State or union territory', 'राज्य या केंद्र शासित प्रदेश')}
            <select value={state ? stateCode : ''} onChange={(event) => changeState(event.target.value)}>
              <option value="">{t('Choose a state', 'राज्य चुनें')}</option>
              {index?.states.slice().sort((a, b) => a.name.localeCompare(b.name)).map((item) => (
                <option key={item.code} value={item.code}>{lang === 'hi' ? stateHindi[item.code] : item.name}</option>
              ))}
            </select>
          </label>
          <label>{t('District', 'ज़िला')}
            <select disabled={!districts} value={supportedDistrict} onChange={(event) => {
              setDistrict(event.target.value); setType(''); setLimit(pageSize);
            }}>
              <option value="">{t('All listed districts', 'सूची के सभी ज़िले')}</option>
              {districts?.map(([name]) => <option key={name} value={name}>{name.replace(/\*+$/, '')}</option>)}
            </select>
          </label>
          <label>{t('Facility type', 'केंद्र का प्रकार')}
            <select disabled={!districts} value={activeType} onChange={(event) => { setCategory(0); setType(event.target.value); setLimit(pageSize); }}>
              <option value="">{t('All facility types', 'सभी प्रकार')}</option>
              {availableTypes.map((id) => <option key={id} value={id}>{typeName(id)}</option>)}
            </select>
          </label>
        </div>
        <div className="district-shortcuts" aria-label={t('Facility categories', 'केंद्र की श्रेणियाँ')}>
          {categories.map(([en, hi], id) => <button key={en} type="button" data-tip={t(en, hi)} title={t(en, hi)} aria-pressed={category === id} onClick={() => { setCategory(id); setType(''); setLimit(pageSize); }}>{t(en, hi)}</button>)}
        </div>
        {shortcuts.length > 0 && <div className="district-shortcuts" aria-label={t('Common facility types', 'प्रमुख केंद्र प्रकार')}>
          {shortcuts.map((id) => <button key={id} type="button" aria-pressed={activeType === String(id)} onClick={() => {
            setCategory(0); setType(activeType === String(id) ? '' : String(id));
            setLimit(pageSize);
          }}>{typeName(id)}</button>)}
        </div>}
        {hasLocalListings && <label className="district-source-filter">
          <input type="checkbox" checked={localOnly} onChange={(event) => {
            setLocalOnly(event.target.checked); setType(''); setLimit(pageSize);
          }} /> {t('State or district published lists only', 'केवल राज्य या ज़िले द्वारा प्रकाशित सूचियाँ')}
        </label>}
        </div>
        <details className="district-sources">
          <summary>{t('Sources and coverage', 'स्रोत और कवरेज')} <ChevronDownIcon /></summary>
          <p>{t('These are published records, not a complete live census. The national snapshots do not identify the operator of each facility. Confirm operating hours, services and eligibility with the provider.',
            'ये प्रकाशित रिकॉर्ड हैं, पूरी लाइव सूची नहीं। राष्ट्रीय सूचियों में हर केंद्र का संचालक दर्ज नहीं है। समय, सेवाओं और पात्रता की पुष्टि सीधे केंद्र से करें।')}</p>
          {index?.sources.map((source) => <p key={source.id}><a href={source.url}>{source.label}</a></p>)}
          {stateCode === 'KA' && <p><a href="https://bengaluruurban.nic.in/en/healthdept/">{t('Bengaluru Urban district health department', 'बेंगलुरु शहरी ज़िला स्वास्थ्य विभाग')}</a></p>}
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
            `${stateHindi[state.code]} में ${total.toLocaleString('hi-IN')} मेल खाते रिकॉर्ड`)}</p>
          {Boolean(district || type || query || onlyLocal || category) && <button type="button" onClick={clearFilters} data-tip={t('Clear filters', 'फ़िल्टर हटाएँ')} title={t('Clear filters', 'फ़िल्टर हटाएँ')}>{t('Clear filters', 'फ़िल्टर हटाएँ')}</button>}
          </div>
          {!!district && !supportedDistrict && <p>{t('That district is absent from this snapshot. Showing all listed districts.', 'वह ज़िला इस सूची में नहीं है। सूची के सभी ज़िले दिखाए जा रहे हैं।')}</p>}
          {!total && <p>{t('No matching facilities. Try a different district, type or search.', 'कोई केंद्र नहीं मिला। दूसरा ज़िला, प्रकार या खोज आज़माएँ।')}</p>}
          {visible.map(([name, rows]) => (
            <section className="district-result" key={name}>
              <h2>{name}</h2>
              <ul className="district-list">{rows.map(([facility, kind, locality, source], rowIndex) => (
                <li key={`${facility}-${kind}-${locality}-${source}-${rowIndex}`}>
                  <div className="district-card-band"><span className="district-kind">{typeName(kind)}</span><span className="card-icon"><Building2 aria-label="Facility"><title>Facility</title></Building2></span>
                  <h3>{formatFacilityName(facility)}</h3><small>{state.name} / {name}</small></div>
                  <div className="card-rows"><span><MapPin aria-label="Location"><title>Location</title></MapPin><strong>Location:</strong> {name}</span><span><Building2 aria-label="Type"><title>Type</title></Building2><strong>Type:</strong> {typeName(kind)}</span><span><ShieldCheck aria-label="Schemes"><title>Schemes</title></ShieldCheck><strong>Schemes:</strong> {t('Confirm with provider', 'केंद्र से पुष्टि करें')}</span><span><Phone aria-label="Helpline"><title>Helpline</title></Phone><strong>Helpline:</strong> 104</span></div>{locality && <p>{locality}</p>}
                  <div className="district-card-links">
                    <span>{index.sources[source]?.label}</span>
                    <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([facility, locality, name, state.name, 'India'].filter(Boolean).join(', '))}`}
                      aria-label={t(`Search maps for ${formatFacilityName(facility)}`, `${formatFacilityName(facility)} को नक्शे में खोजें`)} data-tip={t('Search maps', 'नक्शे में खोजें')} title={t('Search maps', 'नक्शे में खोजें')}>{t('Search maps ↗', 'नक्शे में खोजें ↗')}</a>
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
