import { Search } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { facilityMatches, schemeMatches, stateSchemeCodes, serializeFilters, type Lang } from '../lib/filters';
import './platform.css';
import { navigate, useLocationSnapshot } from '../lib/router';
import { MoonIcon, SunIcon, ChevronDownIcon, ArrowRightIcon, PhoneIcon } from '../components/Icons';

const DistrictFacilities = lazy(() => import('./DistrictFacilities'));
const Catalogue = lazy(() => import('../App'));
const HealthGuide = lazy(() => import('./HealthGuide'));
const Workspace = lazy(() => import('./Workspace'));

const labels = {
  en: {
    districts: 'District facilities', library: 'Health library', home: 'Home', find: 'Find care', assistant: 'Ask the helper', workspace: 'Health workspace',
    emergency: 'Emergency', menu: 'Menu', theme: 'Switch theme', search: 'Open navigation search',
    command: 'Go to a page', placeholder: 'Search pages…', empty: 'No matching pages', loading: 'Loading Medize…',
    headline: 'Check health schemes & find care across India.', intro: 'Explore public health schemes, find facilities near you, and prepare the documents you need before you go.',
    preview: 'Explore care options', previewBlurb: 'Start with a scheme or go straight to the service you need.',
    schemes: 'Health schemes', hospitals: 'Hospitals', medicines: 'Jan Aushadhi',
    guide: 'Before you visit', guideIntro: 'Take the details you need to the right place.',
    steps: ['Choose a state or scheme', 'Check eligibility and documents', 'Confirm with the official provider'],
    helper: 'Get help with the paperwork', helperBody: 'Ask in English or Hindi. Start with guidance from the Medize catalogue, with optional AI assistance.',
    personal: 'Keep track of your care', personalBody: 'Record appointments, medicines, health measurements and journal entries in a private workspace. Try it with sample records first.',
    urgent: 'Need urgent help?', urgentBody: 'Use the emergency numbers below if you need immediate assistance.',
    ambulance: 'Ambulance', general: 'Emergency services', faq: 'Frequently asked questions',
    questions: [
      ['Can Medize confirm my eligibility?', 'Medize shows published scheme information to help you prepare. Confirm eligibility with the official scheme or provider.'],
      ['Does the workspace book appointments?', 'It records appointments you arrange with your doctor or clinic. Contact the provider to confirm or reschedule a visit.'],
      ['What happens to my information?', 'Sample workspace data stays in memory. The public helper uses the catalogue by default. Optional AI processing sends your question to a named provider.'],
    ],
    footer: 'Public health scheme and facility guidance',
  },
  hi: {
    districts: 'ज़िलावार केंद्र', library: 'स्वास्थ्य जानकारी', home: 'मुखपृष्ठ', find: 'स्वास्थ्य सेवाएँ खोजें', assistant: 'सहायक से पूछें', workspace: 'स्वास्थ्य रिकॉर्ड',
    emergency: 'आपातकाल', menu: 'मेनू', theme: 'रंग थीम बदलें', search: 'पृष्ठ खोजें',
    command: 'किसी पृष्ठ पर जाएँ', placeholder: 'पृष्ठ खोजें…', empty: 'कोई पृष्ठ नहीं मिला', loading: 'Medize खुल रहा है…',
    headline: 'भारत में स्वास्थ्य योजनाएँ और केंद्र तुरंत खोजें।', intro: 'सरकारी स्वास्थ्य योजनाएँ देखें, नज़दीकी केंद्र खोजें और जाने से पहले ज़रूरी दस्तावेज़ तैयार करें।',
    preview: 'स्वास्थ्य सेवाएँ देखें', previewBlurb: 'किसी योजना से शुरू करें या सीधे ज़रूरी सेवा चुनें।',
    schemes: 'स्वास्थ्य योजनाएँ', hospitals: 'अस्पताल', medicines: 'जन औषधि',
    guide: 'जाने से पहले', guideIntro: 'सही केंद्र पर ज़रूरी जानकारी लेकर जाएँ।',
    steps: ['राज्य या योजना चुनें', 'पात्रता और दस्तावेज़ देखें', 'आधिकारिक प्रदाता से पुष्टि करें'],
    helper: 'दस्तावेज़ों की जानकारी पाएँ', helperBody: 'अंग्रेज़ी या हिन्दी में पूछें। Medize की सूची से जानकारी लें या चाहें तो AI की मदद लें।',
    personal: 'अपने स्वास्थ्य का रिकॉर्ड रखें', personalBody: 'निजी रिकॉर्ड में मुलाक़ातें, दवाएँ, स्वास्थ्य माप और डायरी दर्ज करें। पहले नमूना रिकॉर्ड से आज़माएँ।',
    urgent: 'तुरंत सहायता चाहिए?', urgentBody: 'तत्काल सहायता के लिए नीचे दिए गए आपातकालीन नंबरों का उपयोग करें।',
    ambulance: 'एम्बुलेंस', general: 'आपातकालीन सेवाएँ', faq: 'अक्सर पूछे जाने वाले सवाल',
    questions: [
      ['क्या Medize मेरी पात्रता की पुष्टि कर सकता है?', 'Medize तैयारी के लिए प्रकाशित जानकारी दिखाता है। पात्रता की पुष्टि आधिकारिक योजना या प्रदाता से करें।'],
      ['क्या यहाँ डॉक्टर से समय लिया जा सकता है?', 'यहाँ आप डॉक्टर या क्लिनिक से तय की गई मुलाक़ात दर्ज कर सकते हैं। पुष्टि या बदलाव के लिए उनसे संपर्क करें।'],
      ['मेरी जानकारी का क्या होता है?', 'नमूना रिकॉर्ड अस्थायी हैं। सार्वजनिक सहायक सामान्यतः सूची से जवाब देता है। AI चुनने पर सवाल बताए गए प्रदाता को भेजा जाता है।'],
    ],
    footer: 'सरकारी स्वास्थ्य योजनाओं और केंद्रों की जानकारी',
  },
};

function preference(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Preferences are optional. */ }
}

export default function Platform() {
  const snapshot = useLocationSnapshot();
  const path = snapshot.pathname.replace(/\/$/, '') || '/';
  const params = new URLSearchParams(snapshot.search);
  const catalogue = path === '/catalogue' || (path === '/' && ['state', 'type', 'scheme', 'q'].some((key) => params.has(key)));
  const requested = params.get('lang');
  const lang: Lang = requested === 'hi' || (requested !== 'en' && preference('medize-language') === 'hi') ? 'hi' : 'en';
  const t = labels[lang];
  const [theme, setTheme] = useState(() => preference('medize-theme') === 'dark' ? 'dark' : 'light');
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState('');
  const [data, setData] = useState<typeof import('../data/catalog') | null>(null);
  const [state, setState] = useState('');
  const [type, setType] = useState('');
  const [scheme, setScheme] = useState('');
  const [active, setActive] = useState(0);
  useEffect(() => { if (path === '/' || menu) void import('../data/catalog').then(setData); }, [path, menu]);
  const openCommands = () => { void import('../data/catalog').then(setData); commands.current?.showModal(); };
  const extraStates = [['AN','Andaman and Nicobar Islands','अंडमान और निकोबार द्वीप समूह'],['CH','Chandigarh','चंडीगढ़'],['DN','Dadra and Nagar Haveli and Daman and Diu','दादरा और नगर हवेली और दमन और दीव'],['LD','Lakshadweep','लक्षद्वीप'],['MN','Manipur','मणिपुर'],['ML','Meghalaya','मेघालय'],['MZ','Mizoram','मिज़ोरम'],['NL','Nagaland','नागालैंड'],['SK','Sikkim','सिक्किम'],['TR','Tripura','त्रिपुरा'],['UK','Uttarakhand','उत्तराखंड']].map(([code,nameEn,nameHi]) => ({code,nameEn,nameHi}));
  const states = [...(data?.fallbackStates ?? []), ...extraStates].sort((a,b) => (lang === 'hi' ? a.nameHi : a.nameEn).localeCompare(lang === 'hi' ? b.nameHi : b.nameEn, lang));
  const filters = { state, type, scheme, q: '', lang };
  const matches = data?.fallbackFacilities.filter(f => facilityMatches(f, filters, stateSchemeCodes(data.fallbackSchemes))).length;
  const schemeCount = data?.fallbackSchemes.filter(s => schemeMatches(s, filters)).length;
  const commands = useRef<HTMLDialogElement>(null);
  const target = (url: string) => {
    const link = new URL(url, location.origin);
    link.searchParams.set('lang', lang);
    return link.pathname + link.search + link.hash;
  };
  const pages = [
    [t.home, '/'], [t.find, '/catalogue'], [t.assistant, '/catalogue#eligibility-helper'],
    [t.workspace, '/workspace'], [t.districts, '/facilities'], [t.library, '/health-guide'], [t.emergency, '/emergency'],
  ];

  const results = [...pages, ...(data?.fallbackSchemes.map(s => [lang === 'hi' ? s.nameHi : s.nameEn, '/catalogue?scheme=' + s.code]) ?? []), ...states.map(s => [lang === 'hi' ? s.nameHi : s.nameEn, '/catalogue?state=' + s.code]), ...(lang === 'hi' ? [['108 एम्बुलेंस','tel:108'],['112 आपातकाल','tel:112'],['104 चिकित्सा सलाह','tel:104'],['14555 PM-JAY हेल्पलाइन','tel:14555']] : [['108 Ambulance','tel:108'],['112 Emergency','tel:112'],['104 Medical advice','tel:104'],['14555 PM-JAY helpline','tel:14555']])].filter(([label]) => label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    savePreference('medize-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (location.hash && location.hash !== '#eligibility-helper') {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
    savePreference('medize-language', lang);
  }, [lang]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      if (!commands.current?.open) openCommands();
      else commands.current.close();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function switchLanguage() {
    const link = new URL(location.href);
    link.searchParams.set('lang', lang === 'en' ? 'hi' : 'en');
    navigate(link.pathname + link.search + link.hash, true);
  }

  return (
    <div onClick={(event) => {
      const anchor = (event.target as HTMLElement).closest('a');
      if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || anchor.target || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin || url.pathname === '/workspace/private' || url.pathname.startsWith('/cdn-cgi/') || url.pathname.startsWith('/api/')) return;
      event.preventDefault(); navigate(url.pathname + url.search + url.hash); setMenu(false);
    }}>
      <header className="platform-header">
        <div className="platform-nav">
          <a className="platform-brand" href={target('/')}><span className="brand-symbol" aria-hidden="true" /> Medize</a>
          <button data-tip={t.menu} title={t.menu} aria-label={t.menu} className="platform-menu" aria-expanded={menu} aria-controls="primary-navigation" onClick={() => setMenu(!menu)}>{t.menu}</button>
          <nav id="primary-navigation" className={menu ? 'nav-links shown' : 'nav-links'}>
            {[[t.find, '/catalogue'], [t.districts, '/facilities'], [t.library, '/health-guide'], [t.workspace, '/workspace']].map(([label, url]) => <a key={url} href={target(url)} aria-current={path === url ? 'page' : undefined}>{label}</a>)}
          </nav>
          <div className="nav-tools">
            <button data-tip={t.search} title={t.search} onClick={openCommands} aria-label={t.search} className="command-trigger"><Search aria-label={t.search}><title>{t.search}</title></Search> Ctrl / ⌘ K</button>
            <button data-tip={lang === 'en' ? 'Switch to Hindi' : 'अंग्रेज़ी में बदलें'} title={lang === 'en' ? 'Switch to Hindi' : 'अंग्रेज़ी में बदलें'} onClick={switchLanguage} aria-label={lang === 'en' ? 'हिन्दी' : 'English'}>{lang === 'en' ? 'हिन्दी' : 'English'}</button>
            <button data-tip={t.theme} title={t.theme} aria-label={lang === 'hi' ? (theme === 'dark' ? 'लाइट मोड चालू करें' : 'डार्क मोड चालू करें') : (theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')} aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>
          </div>
        </div>
      </header>
      {(['/catalogue', '/facilities', '/health-guide', '/workspace', '/emergency'] as string[]).includes(path) && <nav className="breadcrumb" aria-label="Breadcrumb"><a href={target('/')}>{lang === 'hi' ? 'मुखपृष्ठ' : 'Home'}</a><span aria-hidden="true">›</span><span aria-current="page">{({ '/catalogue': t.find, '/facilities': t.districts, '/health-guide': t.library, '/workspace': t.workspace, '/emergency': t.emergency } as Record<string, string>)[path]}</span></nav>}

      <dialog ref={commands} className="command-dialog" aria-label={t.command} onClose={() => { setQuery(''); setActive(0); }} onKeyDown={(event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setActive(n => (n + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % (results.length || 1)); }
        if (event.key === 'Enter' && results[active]) { event.preventDefault(); const url = results[active][1]; commands.current?.close(); if (url.startsWith('tel:')) location.href = url; else navigate(target(url)); }
      }}>
        <form method="dialog"><button aria-label={lang === 'hi' ? 'खोज बंद करें' : 'Close search'}>×</button></form>
        <label>{t.command}<input autoFocus value={query} placeholder={t.placeholder} onChange={event => { setQuery(event.target.value); setActive(0); }} /></label>
        <ul className="command-list">{results.map(([label,url], index) => <li key={url} data-active={index === active}><a href={url.startsWith('tel:') ? url : target(url)} onMouseEnter={() => setActive(index)} onClick={() => commands.current?.close()}>{label}</a></li>)}</ul>
        {!results.length && <p>{t.empty}</p>}
      </dialog>

      <Suspense fallback={<p className="platform-content" role="status">{t.loading}</p>}>
        {catalogue ? <Catalogue initialLang={lang} /> : path === '/facilities' ? <DistrictFacilities lang={lang} /> : ['/workspace', '/workspace/private'].includes(path) ? <Workspace lang={lang} /> : path === '/health-guide' ? <HealthGuide lang={lang} /> : path === '/emergency' ? (<main className="platform-content"><h1>{lang === 'hi' ? 'आपातकालीन हेल्पलाइन और सवाल' : 'Emergency Helplines & FAQ'}</h1><section id="emergency" className="emergency-banner"><h2>{t.urgent}</h2><div className="emergency-grid">{(lang === 'hi' ? [['108','एम्बुलेंस'],['112','आपातकाल'],['104','चिकित्सा सलाह'],['14555','PM-JAY हेल्पलाइन']] : [['108','Ambulance'],['112','Emergency'],['104','Medical advice'],['14555','PM-JAY helpline']]).map(([number,label]) => <a href={'tel:' + number} key={number}><PhoneIcon /> {number} · {label}</a>)}</div></section><section className="faq"><h2>{t.faq}</h2>{[...(lang === 'en' ? [['Is Medize free without login?','Yes. Browse without an account.'],['How do I verify eligibility?','Confirm eligibility with the official scheme or provider.'],['Is my information private and is AI optional?','The catalogue helper works without AI. Optional AI sends your question to the named provider.'],['Can I use it offline?','The offline catalogue is a limited fallback; availability depends on your connection and cached resources.']] : [['क्या यह मुफ़्त और बिना लॉगिन है?','हाँ, बिना खाते के जानकारी देखें।'],['पात्रता की पुष्टि कैसे करें?','आधिकारिक योजना या प्रदाता से पुष्टि करें।'],['क्या मेरी जानकारी निजी है और AI वैकल्पिक है?','सूची सहायक बिना AI चलता है। वैकल्पिक AI आपका सवाल बताए गए प्रदाता को भेजता है।'],['क्या यह ऑफ़लाइन चलेगा?','ऑफ़लाइन सूची सीमित है और उपलब्धता कनेक्शन तथा कैश पर निर्भर है।']])].map(([q,a]) => <details className="faq-item" key={q}><summary>{q}<span className="faq-chevron"><ChevronDownIcon /></span></summary><p>{a}</p></details>)}</section></main>) : (
          <main className="platform-content">
            <section className="landing-hero">
              <div className="hero-copy">
                <h1>{t.headline}</h1>
                <p>{lang === 'en' ? 'Explore PM-JAY, CGHS, ECHS, ESIC and state schemes for free, without login, in English and Hindi.' : 'PM-JAY, CGHS, ECHS, ESIC और राज्य योजनाएँ निःशुल्क, बिना लॉगिन, अंग्रेज़ी और हिन्दी में देखें।'}</p>
                <p className="proof-strip">{lang === 'en' ? '166,960 public facilities · 653 districts · 36 states & UTs · 22 schemes' : '166,960 सार्वजनिक केंद्र · 653 ज़िले · 36 राज्य और केंद्र शासित प्रदेश · 22 योजनाएँ'}</p>
                <div className="hero-actions"><a className="platform-button" href={target('/catalogue')}>{lang === 'en' ? 'Find care now' : 'सेवा खोजें'} <ArrowRightIcon /></a><a className="secondary-button" href={target('/workspace')}>{lang === 'en' ? 'Try sample workspace' : 'नमूना रिकॉर्ड आज़माएँ'}</a></div>
              </div>
              <div className="finder-card">
                <h2>{lang === 'en' ? 'Instant Care Finder' : 'तुरंत स्वास्थ्य सेवा खोजें'}</h2>
                <label>{lang === 'en' ? 'State / UT' : 'राज्य / केंद्र शासित प्रदेश'}<select value={state} onChange={e => setState(e.target.value)}><option value="">{lang === 'en' ? 'All India' : 'पूरा भारत'}</option>{states.map(s => <option key={s.code} value={s.code}>{lang === 'hi' ? s.nameHi : s.nameEn}</option>)}</select></label>
                <div className="finder-chips">{[['hospital','Hospital','अस्पताल'],['jan_aushadhi','Jan Aushadhi','जन औषधि'],['blood_bank','Blood bank','रक्त केंद्र'],['helpline','Helpline','हेल्पलाइन']].map(([code,en,hi]) => <button key={code} aria-pressed={type === code} onClick={() => setType(type === code ? '' : code)}>{lang === 'hi' ? hi : en}</button>)}</div>
                <div className="finder-chips">{[['PMJAY','PM-JAY'],['CGHS','CGHS'],['ECHS','ECHS'],['ESIC','ESIC']].map(([code,label]) => <button key={code} aria-pressed={scheme === code} onClick={() => setScheme(scheme === code ? '' : code)}>{label}</button>)}</div>
                <p className="finder-count">{data ? `${matches} ${lang === 'en' ? 'offline catalogue facilities' : 'ऑफ़लाइन सूची केंद्र'} · ${schemeCount} ${lang === 'en' ? 'schemes' : 'योजनाएँ'}` : t.loading}</p>
                <a className="platform-button" href={'/catalogue?' + serializeFilters(filters)}>{lang === 'en' ? 'Show matching care' : 'मिलती सेवाएँ देखें'} <ArrowRightIcon /></a>
                <div className="finder-shortcuts"><a href={target('/facilities')}>{lang === 'hi' ? '166,960 ज़िलावार केंद्र देखें →' : 'Browse 166,960 district facilities →'}</a><a href={target('/catalogue?scheme=PMJAY')}>{lang === 'hi' ? 'PM-JAY दस्तावेज़ सूची →' : 'PM-JAY checklist →'}</a></div>
              </div>
            </section>
            <section className="visit-guide"><h2>{lang === 'hi' ? 'Medize देखें' : 'Explore Medize'}</h2><div className="launch-pages">{(lang === 'hi' ? [
              [t.find, '/catalogue', 'योजनाएँ और सेवाएँ', 'स्वास्थ्य योजनाएँ और उपलब्ध सेवाएँ खोजें। जाने से पहले पात्रता और दस्तावेज़ देखें।', 'योजना की जानकारी', 'M4 12h16 M12 4v16'],
              [t.districts, '/facilities', 'नज़दीकी केंद्र', 'अपने ज़िले में स्वास्थ्य केंद्र खोजें। जाने से पहले प्रदाता से विवरण की पुष्टि करें।', 'स्थानीय देखभाल', 'M4 20h16 M6 20V7l6-3 6 3v13 M10 20v-5h4v5'],
              [t.library, '/health-guide', 'स्वास्थ्य मार्गदर्शन', 'स्वास्थ्य सेवाओं के बारे में जानकारी पाएँ। अपनी अगली यात्रा के लिए तैयारी करें।', 'यात्रा की तैयारी', 'M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4z M20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z'],
              [t.workspace, '/workspace', 'आपके स्वास्थ्य रिकॉर्ड', 'मुलाक़ातें और दवाएँ एक जगह दर्ज करें। नमूना रिकॉर्ड से शुरुआत करें।', 'देखभाल का रिकॉर्ड', 'M8 4h8 M9 3h6v3H9z M6 5H5v16h14V5h-1 M9 12h6 M12 9v6'],
            ] : [
              [t.find, '/catalogue', 'Schemes and services', 'Explore health schemes and available services. Check eligibility and documents before you go.', 'Scheme information', 'M4 12h16 M12 4v16'],
              [t.districts, '/facilities', 'Care near you', 'Find health facilities in your district. Confirm details with the provider before visiting.', 'Local care', 'M4 20h16 M6 20V7l6-3 6 3v13 M10 20v-5h4v5'],
              [t.library, '/health-guide', 'Health guidance', 'Learn about health services and prepare for your next visit.', 'Visit preparation', 'M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4z M20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z'],
              [t.workspace, '/workspace', 'Your health records', 'Keep appointments and medicines together. Start with sample records.', 'Tracking your care', 'M8 4h8 M9 3h6v3H9z M6 5H5v16h14V5h-1 M9 12h6 M12 9v6'],
            ]).map(([label, url, subtitle, description, best, icon]) => <article className="launch-card" key={url}><div className="launch-header"><span className="launch-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg></span><div><h3>{label}</h3><p className="launch-subtitle">{subtitle}</p></div></div><p className="launch-description">{description}</p><p className="launch-best"><strong>{lang === 'hi' ? 'उपयुक्त:' : 'Best for:'} {best}</strong></p><a className="platform-button launch-button" href={target(url)}>{label} <ArrowRightIcon /></a></article>)}</div><p><a href={target('/emergency')}>{lang === 'hi' ? 'आपातकाल और सवाल →' : 'Emergency & FAQ →'}</a></p></section>
          </main>
        )}
      </Suspense>
      <footer className="platform-footer platform-footer-grid"><b>Medize · Swasthya Setu</b><span>{t.footer}. {lang === 'hi' ? 'स्रोत: MoHFW NIN, Kerala eHealth, NIC HealthGIS और PM-JAY। आधिकारिक प्रदाता से विवरण की पुष्टि करें। बिना लॉगिन जानकारी देखें।' : 'Sources: MoHFW NIN, Kerala eHealth, NIC HealthGIS and PM-JAY. Verify details with the official provider. Browse without login.'} <a href="tel:112">{lang === 'hi' ? 'आपातकाल 112' : 'Emergency 112'}</a> · <a href="tel:108">{lang === 'hi' ? 'एम्बुलेंस 108' : 'Ambulance 108'}</a> · <a href={target('/facilities')}>{lang === 'hi' ? 'ज़िला निर्देशिका' : 'District directory'}</a> · <a href={target('/health-guide')}>{lang === 'hi' ? 'यात्रा मार्गदर्शिका' : 'Visit guide'}</a> · <a href="tel:104">104</a> · <a href="tel:14555">14555</a></span></footer>
    </div>
  );
}
