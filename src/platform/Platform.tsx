import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { Lang } from '../lib/filters';
import './platform.css';

const DistrictFacilities = lazy(() => import('./DistrictFacilities'));
const Catalogue = lazy(() => import('../App'));
const HealthGuide = lazy(() => import('./HealthGuide'));
const Workspace = lazy(() => import('./Workspace'));

const labels = {
  en: {
    districts: 'District facilities', library: 'Health library', home: 'Home', find: 'Find care', assistant: 'Ask the helper', workspace: 'Health workspace',
    emergency: 'Emergency', menu: 'Menu', theme: 'Switch theme', search: 'Open navigation search',
    command: 'Go to a page', placeholder: 'Search pages…', empty: 'No matching pages', loading: 'Loading Medize…',
    headline: 'Find the care you can access.', intro: 'Explore public health schemes, find facilities near you, and prepare the documents you need before you go.',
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
    headline: 'अपने लिए स्वास्थ्य सेवाएँ खोजें।', intro: 'सरकारी स्वास्थ्य योजनाएँ देखें, नज़दीकी केंद्र खोजें और जाने से पहले ज़रूरी दस्तावेज़ तैयार करें।',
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

function Ecg() {
  return (
    <svg className="ecg" viewBox="0 0 330 80" aria-hidden="true">
      <path className="ecg-guide" d="M0 20h330M0 40h330M0 60h330M30 0v80M75 0v80M120 0v80M165 0v80M210 0v80M255 0v80M300 0v80"/>
      <path className="ecg-line" pathLength="100" d="M0 43h68l13-9 11 9h23l12 9 11-39 14 54 10-24h28l15-12 15 12h110"/>
    </svg>
  );
}

export default function Platform() {
  const path = location.pathname.replace(/\/$/, '') || '/';
  const params = new URLSearchParams(location.search);
  const catalogue = path === '/catalogue' || (path === '/' && ['state', 'type', 'scheme', 'q'].some((key) => params.has(key)));
  const requested = params.get('lang');
  const lang: Lang = requested === 'hi' || (requested !== 'en' && preference('medize-language') === 'hi') ? 'hi' : 'en';
  const t = labels[lang];
  const [theme, setTheme] = useState(() => preference('medize-theme') === 'dark' ? 'dark' : 'light');
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState('');
  const commands = useRef<HTMLDialogElement>(null);
  const target = (url: string) => {
    const link = new URL(url, location.origin);
    link.searchParams.set('lang', lang);
    return link.pathname + link.search + link.hash;
  };
  const pages = [
    [t.home, '/'], [t.find, '/catalogue'], [t.assistant, '/catalogue#eligibility-helper'],
    [t.workspace, '/workspace'], [t.districts, '/facilities'], [t.library, '/health-guide'], [t.emergency, '/#emergency'],
  ];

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
      if (!commands.current?.open) commands.current?.showModal();
      else commands.current.close();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function switchLanguage() {
    const link = new URL(location.href);
    link.searchParams.set('lang', lang === 'en' ? 'hi' : 'en');
    location.assign(link);
  }

  return (
    <>
      <header className="platform-header">
        <div className="platform-nav">
          <a className="platform-brand" href={target('/')}><span className="brand-symbol" aria-hidden="true" /> Medize</a>
          <button className="platform-menu" aria-expanded={menu} aria-controls="primary-navigation" onClick={() => setMenu(!menu)}>{t.menu}</button>
          <nav id="primary-navigation" className={menu ? 'nav-links shown' : 'nav-links'}>
            {pages.slice(1, 6).map(([label, url]) => <a key={url} href={target(url)}>{label}</a>)}
          </nav>
          <div className="nav-tools">
            <button onClick={() => commands.current?.showModal()} aria-label={t.search} className="command-trigger">Ctrl / ⌘ K</button>
            <button onClick={switchLanguage} aria-label={lang === 'en' ? 'हिन्दी' : 'English'}>{lang === 'en' ? 'हिन्दी' : 'EN'}</button>
            <button aria-label={t.theme} aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 15a8 8 0 0 1-11-11 8.5 8.5 0 1 0 11 11Z" /></svg>
            </button>
          </div>
        </div>
      </header>

      <dialog ref={commands} className="command-dialog" aria-label={t.command} onClose={() => setQuery('')}>
        <form method="dialog"><button aria-label={lang === 'en' ? 'Close search' : 'खोज बंद करें'}>×</button></form>
        <label>{t.command}<input value={query} placeholder={t.placeholder} onChange={(event) => setQuery(event.target.value)} /></label>
        <ul>{pages.filter(([label]) => label.toLowerCase().includes(query.toLowerCase())).map(([label, url]) => (
          <li key={url}><a href={target(url)} onClick={() => commands.current?.close()}>{label}</a></li>
        ))}</ul>
        {!pages.some(([label]) => label.toLowerCase().includes(query.toLowerCase())) && <p>{t.empty}</p>}
      </dialog>

      <Suspense fallback={<p className="platform-content" role="status">{t.loading}</p>}>
        {catalogue ? <Catalogue initialLang={lang} /> : path === '/facilities' ? <DistrictFacilities lang={lang} /> : ['/workspace', '/workspace/private'].includes(path) ? <Workspace lang={lang} /> : path === '/health-guide' ? <HealthGuide lang={lang} /> : (
          <main className="platform-content">
            <section className="landing-hero">
              <div className="hero-copy">
                <h1>{t.headline}</h1>
                <p>{t.intro}</p>
                <div className="hero-actions">
                  <a className="platform-button" href={target('/catalogue')}>{t.find} <span aria-hidden="true">→</span></a>
                  <a className="secondary-button" href={target('/#emergency')}>{t.emergency}</a>
                </div>
              </div>
              <div className="hero-preview">
                <Ecg />
                <h2>{t.preview}</h2>
                <p>{t.previewBlurb}</p>
                {[[t.schemes, '/catalogue'], [t.hospitals, '/catalogue?type=hospital'], [t.medicines, '/catalogue?type=jan_aushadhi'], [t.districts, '/facilities']].map(([label, url]) => (
                  <a key={url} href={target(url)}>{label}<span aria-hidden="true">↗</span></a>
                ))}
              </div>
            </section>
            <section className="visit-guide">
              <h2>{t.guide}</h2><p>{t.guideIntro}</p>
              <ol>{t.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </section>
            <div className="landing-features">
              <section><h2>{t.helper}</h2><p>{t.helperBody}</p><a href={target('/catalogue#eligibility-helper')}>{t.assistant} →</a></section>
              <section><h2>{t.personal}</h2><p>{t.personalBody}</p><a href={target('/workspace')}>{t.workspace} →</a></section>
            </div>
            <section className="emergency-panel" id="emergency">
              <div><h2>{t.urgent}</h2><p>{t.urgentBody}</p></div>
              <a className="secondary-button" href="tel:112">{t.general} · 112</a>
              <a className="secondary-button" href="tel:108">{t.ambulance} · 108</a>
            </section>
            <section className="faq"><h2>{t.faq}</h2>{t.questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
          </main>
        )}
      </Suspense>
      <footer className="platform-footer"><b>Medize · Swasthya Setu</b><span>{t.footer}</span></footer>
    </>
  );
}
