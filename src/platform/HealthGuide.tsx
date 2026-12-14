import { useState } from 'react';
import type { Lang } from '../lib/filters';

const topics = [
  { en: 'Headaches', hi: 'सिरदर्द', region: ['Head', 'सिर'], url: 'https://www.nhs.uk/symptoms/headaches/' },
  { en: 'Chest pain', hi: 'सीने में दर्द', region: ['Chest', 'सीना'], url: 'https://www.nhs.uk/symptoms/chest-pain/' },
  { en: 'Shortness of breath', hi: 'साँस लेने में तकलीफ़', region: ['Chest', 'सीना'], url: 'https://www.nhs.uk/symptoms/shortness-of-breath/' },
  { en: 'Stomach ache', hi: 'पेट दर्द', region: ['Abdomen', 'पेट'], url: 'https://www.nhs.uk/symptoms/stomach-ache/' },
];
const regions = [topics[0].region, topics[1].region, topics[3].region];

export default function HealthGuide({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const choose = (en: string, hindi: string) => hi ? hindi : en;
  const [region, setRegion] = useState('');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<(typeof topics)[number] | null>(null);
  const [duration, setDuration] = useState('');
  const [severity, setSeverity] = useState('');
  const [summary, setSummary] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const keyword = query.trim().toLowerCase();
  const results = topics.filter((item) => (!region || item.region[0] === region)
    && (item.en.toLowerCase().includes(keyword) || item.hi.includes(keyword)));

  return <main className="platform-content workspace">
    <header className="workspace-title">
      <h1>{choose('Health library', 'स्वास्थ्य जानकारी')}</h1>
      <p>{choose('Find general information and prepare what to tell a clinician.', 'सामान्य जानकारी खोजें और डॉक्टर से बात करने की तैयारी करें।')}</p>
    </header>
    <p className="workspace-notice">{choose('For an emergency in India', 'भारत में आपातकाल के लिए')} <a href="tel:112">{choose('Call 112', '112 पर कॉल करें')}</a></p>
    <div className="workspace-grid">
      <section className="workspace-sheet">
        <h2>{choose('Step 1 · Find a topic', 'चरण 1 · विषय खोजें')}</h2>
        <label className="chart-filters">{choose('Search topics', 'विषय खोजें')}
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <div className="workspace-tabs">
          <button aria-pressed={!region} onClick={() => setRegion('')}>{choose('All regions', 'सभी हिस्से')}</button>
          {regions.map(([en, hindi]) => <button key={en} aria-pressed={region === en} onClick={() => setRegion(en)}>{choose(en, hindi)}</button>)}
        </div>
        {results.length === 0 && <p>{choose('No matching topics.', 'कोई विषय नहीं मिला।')}</p>}
        <ul className="workspace-entries">{results.map((topic) => (
          <li key={topic.url}>
            <button onClick={() => { setSelected(topic); setSummary(false); setDuration(''); setSeverity(''); }}>{topic[lang]}</button>
            <button aria-pressed={bookmarks.includes(topic.url)} onClick={() => setBookmarks((previous) =>
              previous.includes(topic.url) ? previous.filter((url) => url !== topic.url) : [...previous, topic.url])}>
              {choose('Bookmark', 'बुकमार्क')} · {topic[lang]}
            </button>
          </li>
        ))}</ul>
        {selected && <>
          <h2>{choose('Step 2 · Prepare for a conversation', 'चरण 2 · बातचीत की तैयारी करें')}</h2>
          <p>{selected[lang]} · <a href={selected.url} target="_blank" rel="noreferrer">{choose('Read the NHS article in English', 'NHS का अंग्रेज़ी लेख पढ़ें')}</a></p>
          <form className="workspace-form" onSubmit={(event) => { event.preventDefault(); setSummary(true); }}>
            <label>{choose('How long?', 'कितने समय से?')}
              <select required value={duration} onChange={(event) => { setDuration(event.target.value); setSummary(false); }}>
                <option value="">{choose('Choose', 'चुनें')}</option>
                <option>{choose('Hours', 'कुछ घंटे')}</option><option>{choose('Days', 'कुछ दिन')}</option><option>{choose('Weeks or longer', 'कुछ सप्ताह या अधिक')}</option>
              </select>
            </label>
            <label>{choose('How does it feel?', 'आपको कैसा लग रहा है?')}
              <select required value={severity} onChange={(event) => { setSeverity(event.target.value); setSummary(false); }}>
                <option value="">{choose('Choose', 'चुनें')}</option>
                <option>{choose('Mild', 'हल्का')}</option><option>{choose('Moderate', 'मध्यम')}</option><option>{choose('Severe', 'तेज़')}</option>
              </select>
            </label>
            <div className="wide"><button className="platform-button">{choose('Show my notes', 'मेरे नोट दिखाएँ')}</button></div>
          </form>
          {summary && <p role="status">{selected[lang]} · {duration} · {severity}. {choose('Share these details with a clinician. This tool does not assess urgency or diagnose.', 'ये बातें डॉक्टर को बताएँ। यह उपकरण बीमारी का निदान या स्थिति की गंभीरता का आकलन नहीं करता।')}</p>}
        </>}
      </section>
      <aside className="workspace-sheet activity">
        <h2>{choose('Bookmarks this session', 'इस सत्र के बुकमार्क')}</h2>
        <ul>{topics.filter((item) => bookmarks.includes(item.url)).map((item) => <li key={item.url}><a href={item.url} target="_blank" rel="noreferrer">{item[lang]} · NHS</a></li>)}</ul>
        {!bookmarks.length && <p>{choose('No bookmarked topics yet.', 'अभी कोई विषय बुकमार्क नहीं है।')}</p>}
      </aside>
    </div>
  </main>;
}
