import { useState } from 'react';
import type { Lang } from '../lib/filters';
import { navigate } from '../lib/router';
import { AlertTriangleIcon, BookmarkIcon, PhoneIcon } from '../components/Icons';

const topics = [
  { en: 'Headaches', hi: 'सिरदर्द' },
  { en: 'Chest pain', hi: 'सीने में दर्द' },
  { en: 'Shortness of breath', hi: 'साँस लेने में तकलीफ़' },
  { en: 'Stroke warning signs', hi: 'स्ट्रोक के चेतावनी संकेत' },
  { en: 'Severe bleeding', hi: 'गंभीर रक्तस्राव' },
  { en: 'Stomach ache', hi: 'पेट दर्द' },
];
const acute = ['Chest pain', 'Shortness of breath', 'Stroke warning signs', 'Severe bleeding'];
const guides = [
  { id: 'pmjay', en: 'PM-JAY cashless admission checklist', hi: 'पीएम-जय कैशलेस भर्ती की सूची' },
  { id: 'emergency', en: 'Emergency helpline guide', hi: 'आपातकालीन हेल्पलाइन मार्गदर्शिका' },
  { id: 'medicine', en: 'Affordable generic medicines at Jan Aushadhi Kendras', hi: 'जन औषधि केंद्रों पर किफायती जेनेरिक दवाएँ' },
  { id: 'blood', en: 'Blood bank and emergency requisition preparation', hi: 'ब्लड बैंक और आपातकालीन माँग की तैयारी' },
  { id: 'doctor', en: 'Preparing notes for a doctor visit', hi: 'डॉक्टर से मिलने के लिए नोट तैयार करें' },
];
const storageKey = 'medize-guide-bookmarks';

export default function HealthGuide({ lang }: { lang: Lang }) {
  const choose = (en: string, hi: string) => lang === 'hi' ? hi : en;
  const [selected, setSelected] = useState('');
  const [duration, setDuration] = useState('');
  const [severity, setSeverity] = useState('');
  const [copied, setCopied] = useState('');
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem(storageKey) || '[]');
      return Array.isArray(saved) ? saved.filter((item): item is string => typeof item === 'string') : [];
    } catch { return []; }
  });
  const toggleBookmark = (id: string) => {
    const next = bookmarks.includes(id) ? bookmarks.filter((item) => item !== id) : [...bookmarks, id];
    setBookmarks(next);
    try { sessionStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Storage may be unavailable. */ }
  };
  const topic = topics.find((item) => item.en === selected);
  const summary = `${choose('Topic', 'विषय')}: ${topic?.[lang] || choose('Not selected', 'नहीं चुना')}\n${choose('Duration', 'अवधि')}: ${duration || choose('Not selected', 'नहीं चुना')}\n${choose('Severity', 'गंभीरता')}: ${severity === 'Severe' ? choose('Severe', 'गंभीर') : severity === 'Moderate' ? choose('Moderate', 'मध्यम') : severity === 'Mild' ? choose('Mild', 'हल्का') : choose('Not selected', 'नहीं चुना')}`;

  return <main className="platform-content workspace">
    <header className="workspace-title">
      <h1>{choose('Visit guides', 'उपचार मार्गदर्शिका')}</h1>
      <p>{choose('Practical information to help you prepare for care in India.', 'भारत में उपचार की तैयारी के लिए उपयोगी जानकारी।')}</p>
    </header>
    <div className="workspace-grid">
      <section className="workspace-sheet">
        <h2>{choose('Prepare for a doctor visit', 'डॉक्टर से मिलने की तैयारी करें')}</h2>
        {(acute.includes(selected) || severity === 'Severe') && <div role="alert" style={{ background: '#a61b29', color: '#fff', padding: '1rem', marginBottom: '1rem' }}>
          <strong><AlertTriangleIcon /> {choose('Seek emergency help immediately.', 'तुरंत आपातकालीन सहायता लें।')}</strong>{' '}
          <a style={{ color: '#fff' }} href="tel:108"><PhoneIcon /> {choose('Call 108 (Ambulance)', '108 पर कॉल करें (एम्बुलेंस)')}</a>{' · '}
          <a style={{ color: '#fff' }} href="tel:112"><AlertTriangleIcon /> {choose('Call 112 (Emergency)', '112 पर कॉल करें (आपातकाल)')}</a>
        </div>}
        <form className="workspace-form" onSubmit={(event) => event.preventDefault()}>
          <label>{choose('Topic', 'विषय')}
            <select value={selected} onChange={(event) => { setSelected(event.target.value); setCopied(''); }}>
              <option value="">{choose('Choose', 'चुनें')}</option>
              {topics.map((item) => <option key={item.en} value={item.en}>{item[lang]}</option>)}
            </select>
          </label>
          <label>{choose('How long?', 'कितने समय से?')}
            <input value={duration} onChange={(event) => { setDuration(event.target.value); setCopied(''); }} />
          </label>
          <label>{choose('Severity', 'गंभीरता')}
            <select value={severity} onChange={(event) => { setSeverity(event.target.value); setCopied(''); }}>
              <option value="">{choose('Choose', 'चुनें')}</option>
              <option value="Mild">{choose('Mild', 'हल्का')}</option>
              <option value="Moderate">{choose('Moderate', 'मध्यम')}</option>
              <option value="Severe">{choose('Severe', 'गंभीर')}</option>
            </select>
          </label>
        </form>
        <p>{choose('Share these notes with a clinician. This tool does not diagnose or assess urgency.', 'ये नोट डॉक्टर को बताएँ। यह उपकरण निदान या स्थिति की तात्कालिकता का आकलन नहीं करता।')}</p>
        <pre style={{ whiteSpace: 'pre-wrap' }}>{summary}</pre>
        <button type="button" data-tip={choose('Copy visit summary', 'उपचार सारांश कॉपी करें')} title={choose('Copy visit summary', 'उपचार सारांश कॉपी करें')} onClick={() => { navigator.clipboard.writeText(summary).then(() => setCopied('success')).catch(() => setCopied('error')); }}>{choose('Copy visit summary', 'उपचार सारांश कॉपी करें')}</button>
        {copied && <p role="status">{copied === 'success' ? choose('Copied.', 'कॉपी हो गया।') : choose('Could not copy. Select the notes above to copy them.', 'कॉपी नहीं हुआ। ऊपर के नोट चुनकर कॉपी करें।')}</p>}
      </section>
      <aside className="workspace-sheet activity">
        <h2>{choose('Visit guides', 'उपचार मार्गदर्शिकाएँ')}</h2>
        {guides.map((guide) => <section key={guide.id}>
          <h3>{guide[lang]}</h3>
          <button type="button" aria-pressed={bookmarks.includes(guide.id)} data-tip={bookmarks.includes(guide.id) ? choose('Saved', 'सहेजा') : choose('Save', 'सहेजें')} title={bookmarks.includes(guide.id) ? choose('Saved', 'सहेजा') : choose('Save', 'सहेजें')} aria-label={`${bookmarks.includes(guide.id) ? choose('Saved', 'सहेजा') : choose('Save', 'सहेजें')} · ${guide[lang]}`} onClick={() => toggleBookmark(guide.id)}><BookmarkIcon /> {bookmarks.includes(guide.id) ? choose('Saved', 'सहेजा') : choose('Save', 'सहेजें')}</button>
          {guide.id === 'pmjay' && <><p>{choose('At the hospital help desk, ask about PM-JAY eligibility and cashless admission. Bring identification and your scheme card or details. Ask the desk to confirm coverage and required documents before admission.', 'अस्पताल के सहायता डेस्क पर पीएम-जय पात्रता और कैशलेस भर्ती के बारे में पूछें। पहचान पत्र और योजना कार्ड या विवरण साथ लाएँ। भर्ती से पहले कवरेज और आवश्यक दस्तावेज़ की पुष्टि करें।')}</p><p><a href="tel:14555">14555</a> · <button type="button" onClick={() => navigate(`/catalogue?lang=${lang}&scheme=PMJAY`)} data-tip={choose('Find PM-JAY facilities', 'पीएम-जय सुविधाएँ खोजें')} title={choose('Find PM-JAY facilities', 'पीएम-जय सुविधाएँ खोजें')}>{choose('Find PM-JAY facilities', 'पीएम-जय सुविधाएँ खोजें')}</button></p></>}
          {guide.id === 'emergency' && <p><a href="tel:108">108 · {choose('Ambulance', 'एम्बुलेंस')}</a><br /><a href="tel:112">112 · {choose('Emergency', 'आपातकाल')}</a><br /><a href="tel:104">104 · {choose('Medical advice', 'चिकित्सा सलाह')}</a><br /><a href="tel:14555">14555 · {choose('PM-JAY helpline', 'पीएम-जय हेल्पलाइन')}</a></p>}
          {guide.id === 'medicine' && <><p>{choose('Bring your prescription and ask the pharmacist about available generic medicines. Check any substitution with your clinician or pharmacist.', 'अपना पर्चा साथ लाएँ और फार्मासिस्ट से उपलब्ध जेनेरिक दवाओं के बारे में पूछें। दवा बदलने से पहले डॉक्टर या फार्मासिस्ट से जाँचें।')}</p><button type="button" onClick={() => navigate(`/catalogue?lang=${lang}&type=jan_aushadhi`)} data-tip={choose('Find Jan Aushadhi Kendras', 'जन औषधि केंद्र खोजें')} title={choose('Find Jan Aushadhi Kendras', 'जन औषधि केंद्र खोजें')}>{choose('Find Jan Aushadhi Kendras', 'जन औषधि केंद्र खोजें')}</button></>}
          {guide.id === 'blood' && <><p>{choose('Bring the hospital requisition slip with the blood group and units requested. Ask the blood bank about availability and donor requirements; potential donors should ask about eligibility.', 'अस्पताल की माँग पर्ची साथ लाएँ, जिसमें रक्त समूह और आवश्यक यूनिट हों। उपलब्धता और दाता की आवश्यकताओं के बारे में ब्लड बैंक से पूछें; संभावित दाता पात्रता की जानकारी लें।')}</p><button type="button" onClick={() => navigate(`/catalogue?lang=${lang}&type=blood_bank`)} data-tip={choose('Find blood banks', 'ब्लड बैंक खोजें')} title={choose('Find blood banks', 'ब्लड बैंक खोजें')}>{choose('Find blood banks', 'ब्लड बैंक खोजें')}</button></>}
          {guide.id === 'doctor' && <p>{choose('Record when symptoms began and their severity using the form. For chest pain, breathing difficulty, stroke signs, severe bleeding or severe symptoms, seek emergency help immediately.', 'लक्षण कब शुरू हुए और उनकी गंभीरता ऊपर दर्ज करें। सीने में दर्द, साँस की तकलीफ़, स्ट्रोक के संकेत, गंभीर रक्तस्राव या गंभीर लक्षणों पर तुरंत आपातकालीन सहायता लें।')}</p>}
        </section>)}
      </aside>
    </div>
  </main>;
}
