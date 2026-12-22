import { lazy, Suspense, useEffect, useState, type FormEvent } from 'react';
import { isEntry, metrics, type Entry, type EntryInput, type Metric } from '../../shared/workspace';
import type { Lang } from '../lib/filters';

const Reports = lazy(() => import('./Reports'));

const copy = {
  en: {
    title: 'Your health workspace', intro: 'Keep your everyday health records in one place.',
    waiting: 'Checking private access…', locked: 'Private access requires sign in.',
    demo: 'Try with sample data', demoNotice: 'Sample mode — fictional records stored in this tab only. Do not enter real IDs.',
    signIn: 'Sign in for private sync', exit: 'Exit sample workspace', signOut: 'Sign out', active: 'Private workspace',
    metric: 'Health tracker', medication: 'Medications', appointment: 'Appointments', journal: 'Wellness journal', emergency: 'Emergency contacts',
    phone: 'Contact number', dosage: 'Prescribed dosage', notesEmergency: 'Personal information to share in an emergency',
    upcoming: 'Upcoming', past: 'Past', anyDay: 'All dates', calendar: 'Download calendar reminder',
    mood: 'Mood', stress: 'Stress', rest: 'Sleep quality', skip: 'Skip', rating: 'Rate from 1 to 5',
    emergencyNote: 'Use emergency services for immediate help. This card stays in your workspace until you choose to share it.',
    getLocation: 'Show my coordinates', locationHelp: 'Your browser asks before accessing your location. The coordinates appear here for you to share yourself.',
    locationError: 'Your location could not be determined.',
    recent: 'Recent activity', empty: 'No entries in this view.', add: 'Add entry', save: 'Save entry', cancel: 'Cancel edit',
    edit: 'Edit', remove: 'Delete', clear: 'Delete all entries', confirm: 'Permanently delete all entries from this workspace?',
    date: 'Date', time: 'Time', titleField: 'Name or title', detail: 'Notes', value: 'Measurement', measure: 'Metric',
    status: 'Status', planned: 'Planned', taken: 'Taken', missed: 'Missed', manual: 'Manually entered',
    weekly: '7 days', monthly: '30 days', all: 'All dates', chart: 'Measurement history', export: 'Export filtered measurements as CSV',
    saving: 'Saving…', failed: 'Could not save that change. Check your connection and try again.', invalid: 'Check the entry values and date.',
    medicationNote: 'Record your prescribed dosage in the notes. Ask your prescriber about changes.',
    appointmentNote: 'This records your plans. Confirm bookings and schedule changes directly with the provider.',
    sample: ['Daily walk', 'Routine checkup', 'Evening reflection'],
    metrics: ['Weight', 'Sleep', 'Water', 'Activity', 'Systolic pressure', 'Diastolic pressure', 'Heart rate', 'Blood glucose'],
  },
  hi: {
    title: 'आपका स्वास्थ्य रिकॉर्ड', intro: 'अपने रोज़ के स्वास्थ्य रिकॉर्ड एक जगह रखें।',
    waiting: 'निजी पहुँच जाँची जा रही है…', locked: 'निजी रिकॉर्ड के लिए साइन इन करें।',
    demo: 'नमूना रिकॉर्ड आज़माएँ', demoNotice: 'नमूना मोड — काल्पनिक रिकॉर्ड केवल इस टैब में सहेजे जाते हैं। असली पहचान संख्या दर्ज न करें।',
    signIn: 'निजी सिंक के लिए साइन इन करें', exit: 'नमूने से बाहर निकलें', signOut: 'साइन आउट करें', active: 'निजी रिकॉर्ड',
    metric: 'स्वास्थ्य माप', medication: 'दवाएँ', appointment: 'मुलाक़ातें', journal: 'स्वास्थ्य डायरी', emergency: 'आपातकालीन संपर्क',
    phone: 'संपर्क नंबर', dosage: 'डॉक्टर की बताई खुराक', notesEmergency: 'आपातकाल में बताने के लिए निजी जानकारी',
    upcoming: 'आने वाली', past: 'पिछली', anyDay: 'सभी तारीखें', calendar: 'कैलेंडर रिमाइंडर डाउनलोड करें',
    mood: 'मनोदशा', stress: 'तनाव', rest: 'नींद की गुणवत्ता', skip: 'छोड़ें', rating: '1 से 5 तक अंक दें',
    emergencyNote: 'तत्काल मदद के लिए आपातकालीन सेवाओं से संपर्क करें। यह कार्ड आपके रिकॉर्ड में रहता है और आप चाहें तभी इसे साझा करें।',
    getLocation: 'मेरी स्थिति के निर्देशांक दिखाएँ', locationHelp: 'ब्राउज़र स्थान की जानकारी लेने से पहले अनुमति माँगेगा। निर्देशांक यहाँ दिखेंगे और आप उन्हें स्वयं साझा कर सकते हैं।',
    locationError: 'आपके स्थान का पता नहीं चल सका।',
    recent: 'हाल की गतिविधि', empty: 'इस सूची में कोई रिकॉर्ड नहीं है।', add: 'रिकॉर्ड जोड़ें', save: 'सहेजें', cancel: 'संपादन रद्द करें',
    edit: 'संपादित करें', remove: 'हटाएँ', clear: 'सभी रिकॉर्ड हटाएँ', confirm: 'इस रिकॉर्ड क्षेत्र की सभी प्रविष्टियाँ स्थायी रूप से हटाएँ?',
    date: 'तारीख', time: 'समय', titleField: 'नाम या शीर्षक', detail: 'नोट्स', value: 'माप', measure: 'माप का प्रकार',
    status: 'स्थिति', planned: 'तय', taken: 'ली गई', missed: 'छूट गई', manual: 'खुद दर्ज किया गया',
    weekly: '7 दिन', monthly: '30 दिन', all: 'सभी तारीखें', chart: 'पिछले माप', export: 'चुने हुए माप CSV में डाउनलोड करें',
    saving: 'सहेजा जा रहा है…', failed: 'बदलाव सहेजे नहीं गए। कनेक्शन जाँचकर फिर कोशिश करें।', invalid: 'प्रविष्टि और तारीख जाँचें।',
    medicationNote: 'डॉक्टर की बताई खुराक नोट में लिखें। बदलाव के लिए डॉक्टर से पूछें।',
    appointmentNote: 'यह आपकी योजना का रिकॉर्ड है। बुकिंग या समय बदलने की पुष्टि सीधे प्रदाता से करें।',
    sample: ['रोज़ की सैर', 'नियमित जाँच', 'शाम की डायरी'],
    metrics: ['वज़न', 'नींद', 'पानी', 'गतिविधि', 'सिस्टोलिक दबाव', 'डायस्टोलिक दबाव', 'हृदय गति', 'रक्त शर्करा'],
  },
};
const sections = ['metric', 'medication', 'appointment', 'journal', 'emergency'] as const;
const metricKeys = Object.keys(metrics) as Metric[];
const endpoint = '/api/workspace/entries';

function dayAt(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function samples(lang: Lang): Entry[] {
  return [
    ...[7.5, 6.8, 7.2, 8, 7.4].map((value, i): Entry => (
      { id: crypto.randomUUID(), kind: 'metric', metric: 'sleep', value, date: dayAt(i - 5) }
    )),
    ...([['systolic', 120], ['diastolic', 80], ['glucose', 95]] as const).map(([metric, value]): Entry => ({ id: crypto.randomUUID(), kind: 'metric', metric, value, date: dayAt() })),
    { id: crypto.randomUUID(), kind: 'medication', date: dayAt(), title: 'Sample medication', detail: 'Fictional example', time: '09:00', dosage: 'Example dose', status: 'planned' },
    { id: crypto.randomUUID(), kind: 'emergency', date: dayAt(), title: 'Sample contact', detail: 'Fictional contact', phone: '0000000000' },
    { id: crypto.randomUUID(), kind: 'appointment', date: dayAt(2), title: copy[lang].sample[1], detail: '', time: '11:30' },
    { id: crypto.randomUUID(), kind: 'journal', date: dayAt(), title: copy[lang].sample[2], detail: '' },
  ];
}

function downloadText(content: string, type: string, filename: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function calendarReminder(entry: Extract<Entry, { kind: 'appointment' | 'medication' }>) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const start = entry.date.replace(/-/g, '') + 'T' + entry.time.replace(':', '') + '00';
  const endDate = new Date(`${entry.date}T${entry.time}:00`);
  endDate.setMinutes(endDate.getMinutes() + 30);
  const end = [endDate.getFullYear(), String(endDate.getMonth() + 1).padStart(2, '0'), String(endDate.getDate()).padStart(2, '0')].join('') + 'T' + [endDate.getHours(), endDate.getMinutes(), endDate.getSeconds()].map((part) => String(part).padStart(2, '0')).join('');
  // Use a generic title so exported reminders do not reveal a prescription or clinic.
  const title = entry.kind === 'appointment' ? 'Appointment reminder' : 'Medication reminder';
  downloadText([
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Medize//Personal reminders//EN',
    'BEGIN:VEVENT', `UID:${entry.id}@medize`, `DTSTAMP:${stamp}`, `DTSTART:${start}`, `DTEND:${end}`,
    `SUMMARY:${title}`, 'BEGIN:VALARM', 'TRIGGER:-PT15M', 'ACTION:DISPLAY',
    `DESCRIPTION:${title}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n'), 'text/calendar', 'medize-reminder.ics');
}

function exportCsv(entries: Entry[]) {
  const rows = entries.flatMap((entry) => entry.kind === 'metric'
    ? [[entry.date, entry.metric, entry.value, metrics[entry.metric], 'manual'].join(',')] : []);
  downloadText(['date,metric,value,unit,source', ...rows].join('\n'), 'text/csv', 'medize-measurements.csv');
}

export default function Workspace({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [mode, setMode] = useState<'loading' | 'locked' | 'private' | 'sample'>('loading');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [section, setSection] = useState<EntryInput['kind']>('metric');
  const [metric, setMetric] = useState<Metric>('sleep');
  const [period, setPeriod] = useState(7);
  const [editor, setEditor] = useState<Entry | 'new' | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState('');
  const [canSignIn, setCanSignIn] = useState(false);
  const [scheduleDay, setScheduleDay] = useState('');
  const [scheduleScope, setScheduleScope] = useState<'upcoming' | 'past' | 'anyDay'>('anyDay');
  const [coordinates, setCoordinates] = useState('');
  const [locationError, setLocationError] = useState(false);
  const scheduled = section === 'appointment' || section === 'medication';
  function showLocation() {
    setCoordinates('');
    setLocationError(false);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => setCoordinates(`${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`),
      () => setLocationError(true),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 0 },
    );
  }
  const metricLabel = (key: Metric) => t.metrics[metricKeys.indexOf(key)];

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal, cache: 'no-store' } as const;
    const openSample = () => {
      let saved: Entry[] | null = null;
      try {
        const raw = sessionStorage.getItem('medize-sample-workspace');
        if (raw !== null) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.every((item) => isEntry(item) && 'id' in item && typeof item.id === 'string')) saved = parsed as Entry[];
        }
      } catch { /* Storage may be unavailable. */ }
      setEntries(saved ?? samples(lang));
      setMode('sample');
    };
    fetch('/api/workspace-status', options)
      .then(async (response) => {
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (controller.signal.aborted) return;
        setCanSignIn(data.configured === true);
        if (data.configured !== true) {
          openSample();
          return;
        }
        const entriesResponse = await fetch(endpoint, options);
        if (!entriesResponse.ok || entriesResponse.redirected) throw new Error();
        const result: Entry[] = await entriesResponse.json();
        if (!controller.signal.aborted) {
          setEntries(result);
          setMode('private');
        }
      })
      .catch(() => { if (!controller.signal.aborted) openSample(); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (mode === 'sample') {
      try { sessionStorage.setItem('medize-sample-workspace', JSON.stringify(entries)); } catch { /* Storage may be unavailable. */ }
    }
  }, [entries, mode]);

  async function mutate(id: string | undefined, entry?: EntryInput) {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      if (entry) {
        let saved: Entry;
        if (mode === 'sample') saved = { ...entry, id: id ?? crypto.randomUUID() };
        else {
          const response = await fetch(id ? `${endpoint}/${id}` : endpoint, {
            method: id ? 'PUT' : 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(entry),
          });
          if (!response.ok) throw new Error();
          saved = await response.json();
        }
        setEntries((previous) => [saved, ...previous.filter((item) => item.id !== saved.id)]);
      } else {
        if (mode === 'private') {
          const response = await fetch(id ? `${endpoint}/${id}` : endpoint, { method: 'DELETE' });
          if (!response.ok) throw new Error();
        }
        setEntries((previous) => id ? previous.filter((item) => item.id !== id) : []);
      }
      setEditor(null);
    } catch {
      setError(t.failed);
    } finally {
      setBusy(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? '').trim();
    const common = { kind: section, date: field('date') || dayAt() };
    const rating = (name: string) => field(name) ? Number(field(name)) : undefined;
    const entry = section === 'metric'
      ? { ...common, metric: field('metric'), value: field('value') === '' ? NaN : Number(field('value')) }
      : { ...common, title: field('title'), detail: field('detail'), time: field('time'), status: field('status'),
          dosage: field('dosage'), phone: field('phone').replace(/[ ()-]/g, ''),
          mood: rating('mood'), stress: rating('stress'), rest: rating('rest') };
    if (!isEntry(entry)) {
      setError(t.invalid);
      return;
    }
    if (entry.kind === 'metric') setMetric(entry.metric);
    void mutate(editor && editor !== 'new' ? editor.id : undefined, entry);
  }

  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
  const visible = sorted.filter((entry) => {
    if (entry.kind !== section) return false;
    if (entry.kind === 'metric') return entry.metric === metric && (!period || (entry.date >= dayAt(1 - period) && entry.date <= dayAt()));
    if (entry.kind !== 'medication' && entry.kind !== 'appointment') return true;
    if (scheduleDay && entry.date !== scheduleDay) return false;
    if (scheduleScope === 'upcoming') return entry.date >= dayAt();
    if (scheduleScope === 'past') return entry.date < dayAt();
    return true;
  });
  const history = visible.flatMap((entry) => entry.kind === 'metric' ? [entry] : []).reverse();
  const maximum = Math.max(1, ...history.map((entry) => entry.value));
  const editing = editor === 'new' ? null : editor;

  function title(entry: Entry) {
    return entry.kind === 'metric'
      ? `${metricLabel(entry.metric)} · ${entry.value} ${metrics[entry.metric]}` : entry.title;
  }

  return (
    <main className="platform-content workspace">
      <header className="workspace-title"><h1>{t.title}</h1><p>{t.intro}</p></header>
      {mode === 'loading' && <p role="status">{t.waiting}</p>}
      {mode === 'locked' && (
        <section className="workspace-sheet">
          <p>{t.locked}</p>
          <div className="hero-actions">
            <button className="platform-button" onClick={() => { setEntries(samples(lang)); setMode('sample'); }}>{t.demo}</button>
            {canSignIn && <a className="secondary-button" href={`/workspace/private?lang=${lang}`}>{t.signIn}</a>}
          </div>
        </section>
      )}
      {(mode === 'private' || mode === 'sample') && <>
        <div className="workspace-notice">
          <p>{mode === 'sample' ? t.demoNotice : t.active}</p>
          {mode === 'sample'
            ? canSignIn && <a href={`/workspace/private?lang=${lang}`}>{t.signIn}</a>
            : <a href="/cdn-cgi/access/logout">{t.signOut}</a>}
        </div>
        <nav className="workspace-tabs" aria-label={t.title}>
          {sections.map((name) => (
            <button key={name} disabled={busy} data-tip={t[name]} title={t[name]} aria-pressed={section === name} onClick={() => { setSection(name); setEditor(null); setError(''); }}>{t[name]}</button>
          ))}
        </nav>
        <div className="workspace-grid">
          <section className="workspace-sheet">
            <div className="sheet-heading"><h2>{t[section]}</h2><button className="platform-button" disabled={busy} onClick={() => setEditor('new')} data-tip={t.add} title={t.add}>{t.add}</button></div>
            {section === 'medication' && <p>{t.medicationNote}</p>}
            {section === 'appointment' && <p>{t.appointmentNote}</p>}
            {section === 'emergency' && <>
              <p>{t.emergencyNote} <a href="tel:108">108</a> · <a href="tel:112">112</a></p>
              {navigator.geolocation && <p>{t.locationHelp} <button onClick={showLocation}>{t.getLocation}</button></p>}
              {coordinates && <div role="status"><p>{coordinates}</p>
                <button onClick={() => void navigator.clipboard.writeText(coordinates)} data-tip={lang === 'hi' ? 'निर्देशांक कॉपी करें' : 'Copy coordinates'} title={lang === 'hi' ? 'निर्देशांक कॉपी करें' : 'Copy coordinates'}>{lang === 'hi' ? 'निर्देशांक कॉपी करें' : 'Copy coordinates'}</button>{' '}
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(coordinates)}`} data-tip={lang === 'hi' ? 'मैप में खोलें' : 'Open in Maps'} title={lang === 'hi' ? 'मैप में खोलें' : 'Open in Maps'} target="_blank" rel="noreferrer">{lang === 'hi' ? 'मैप में खोलें' : 'Open in Maps'}</a>{' · '}
                <a href={`sms:?body=${encodeURIComponent(coordinates)}`} data-tip={lang === 'hi' ? 'SMS से साझा करें' : 'Share via SMS'} title={lang === 'hi' ? 'SMS से साझा करें' : 'Share via SMS'}>{lang === 'hi' ? 'SMS से साझा करें' : 'Share via SMS'}</a>{' · '}
                <a href={`https://wa.me/?text=${encodeURIComponent(coordinates)}`} data-tip={lang === 'hi' ? 'WhatsApp से साझा करें' : 'Share via WhatsApp'} title={lang === 'hi' ? 'WhatsApp से साझा करें' : 'Share via WhatsApp'} target="_blank" rel="noreferrer">{lang === 'hi' ? 'WhatsApp से साझा करें' : 'Share via WhatsApp'}</a>
              </div>}
              {locationError && <p role="alert">{t.locationError}</p>}
            </>}
            {scheduled && <div className="chart-filters">
              <label>{t.date}<input type="date" value={scheduleDay} onChange={(event) => setScheduleDay(event.target.value)} /></label>
              <div className="workspace-tabs">{(['anyDay', 'upcoming', 'past'] as const).map((scope) => (
                <button key={scope} aria-pressed={scheduleScope === scope} onClick={() => setScheduleScope(scope)}>{t[scope]}</button>
              ))}</div>
            </div>}
            {error && <p role="alert">{error}</p>}
            {busy && <p role="status">{t.saving}</p>}
            {editor && <form className="workspace-form" key={editing?.id ?? 'new'} onSubmit={submit}>
              {section !== 'emergency' && <label>{t.date}<input name="date" type="date" required defaultValue={editing?.date ?? dayAt()} /></label>}
              {section === 'metric' ? <>
                <label>{t.measure}<select name="metric" defaultValue={editing?.kind === 'metric' ? editing.metric : metric}>
                  {metricKeys.map((key) => <option key={key} value={key}>{metricLabel(key)} ({metrics[key]})</option>)}
                </select></label>
                <label>{t.value}<input name="value" required type="number" min="0" max="100000" step="any" defaultValue={editing?.kind === 'metric' ? editing.value : undefined} /></label>
              </> : <>
                <label>{t.titleField}<input name="title" required maxLength={120} defaultValue={editing && editing.kind !== 'metric' ? editing.title : ''} /></label>
                {scheduled && <label>{t.time}<input name="time" type="time" required defaultValue={editing && 'time' in editing ? editing.time : undefined} /></label>}
                {section === 'emergency' && <label>{t.phone}<input name="phone" type="tel" required maxLength={24} defaultValue={editing?.kind === 'emergency' ? editing.phone : ''} /></label>}
                {section === 'medication' && <label>{t.dosage}<input name="dosage" maxLength={120} defaultValue={editing?.kind === 'medication' ? editing.dosage : ''} /></label>}
                {section === 'journal' && (['mood', 'stress', 'rest'] as const).map((name) =>
                  <label key={name}>{t[name]} · {t.rating}<select name={name} defaultValue={editing?.kind === 'journal' ? editing[name] ?? '' : ''}>
                    <option value="">{t.skip}</option>{[1, 2, 3, 4, 5].map((value) => <option key={value}>{value}</option>)}
                  </select></label>
                )}
                {section === 'medication' && <label>{t.status}<select name="status" defaultValue={editing?.kind === 'medication' ? editing.status : 'planned'}>
                  {(['planned', 'taken', 'missed'] as const).map((status) => <option key={status} value={status}>{t[status]}</option>)}
                </select></label>}
                <label className="wide">{section === 'emergency' ? t.notesEmergency : t.detail}<textarea name="detail" rows={3} maxLength={2000} defaultValue={editing && editing.kind !== 'metric' ? editing.detail : ''} /></label>
              </>}
              <div className="hero-actions wide"><button className="platform-button" disabled={busy}>{t.save}</button><button type="button" disabled={busy} onClick={() => setEditor(null)}>{t.cancel}</button></div>
            </form>}
            {section === 'metric' && <>
              <div className="chart-filters">
                <label>{t.measure}<select value={metric} onChange={(event) => setMetric(event.target.value as Metric)}>
                  {metricKeys.map((key) => <option key={key} value={key}>{metricLabel(key)}</option>)}
                </select></label>
                <div className="workspace-tabs" aria-label={t.chart}>
                  {[[7, t.weekly], [30, t.monthly], [0, t.all]].map(([days, label]) => (
                    <button key={days} aria-pressed={period === days} onClick={() => setPeriod(Number(days))}>{label}</button>
                  ))}
                </div>
              </div>
              {!!history.length && <figure className="measurement-chart"><figcaption>{t.chart} · {metricLabel(metric)} ({metrics[metric]})</figcaption>
                {history.length > 14 && <p>{lang === 'hi' ? `कुल ${history.length} में से नवीनतम 14` : `Showing latest 14 of ${history.length}`}</p>}
                <p style={{ fontVariantNumeric: 'tabular-nums' }}>0 – {maximum} {metrics[metric]}</p>
                <svg role="img" aria-label={history.slice(-14).map((entry) => `${entry.date}: ${entry.value} ${metrics[metric]}`).join('; ')} viewBox={`0 0 700 220`} style={{ width: '100%', fontVariantNumeric: 'tabular-nums' }}>
                  {history.slice(-14).map((entry, i, shown) => {
                    const width = 680 / shown.length;
                    const height = 150 * entry.value / maximum;
                    return <g key={entry.id}><rect x={10 + i * width} y={160 - height} width={Math.max(2, width - 5)} height={height} fill="currentColor" /><text x={10 + i * width} y="180" fontSize="10">{entry.date.slice(5)}</text><title>{title(entry)} · {entry.date}</title></g>;
                  })}
                </svg>
              </figure>}
              {!!history.length && <button onClick={() => exportCsv(visible)} data-tip={t.export} title={t.export}>{t.export}</button>}
            </>}
            {!visible.length && <p>{t.empty}</p>}
            <ul className="workspace-entries">{visible.map((entry) => (
              <li key={entry.id}>
                <div>
                  <b>{title(entry)}</b><p><time dateTime={entry.date}>{entry.date}</time>{'time' in entry && ` · ${entry.time}`}{entry.kind === 'medication' && ` · ${t[entry.status]}`}{entry.kind === 'metric' && ` · ${t.manual}`}</p>
                  {'detail' in entry && entry.detail && <p>{entry.detail}</p>}
                  {entry.kind === 'medication' && entry.dosage && <p>{t.dosage} · {entry.dosage}</p>}
                  {entry.kind === 'journal' && (['mood', 'stress', 'rest'] as const).map((name) => entry[name] && <p key={name}>{t[name]} · {entry[name]}/5</p>)}
                  {entry.kind === 'emergency' && <p><a href={`tel:${entry.phone}`}>{entry.phone}</a></p>}
                  {(entry.kind === 'medication' || entry.kind === 'appointment') && <button onClick={() => calendarReminder(entry)} data-tip={t.calendar} title={t.calendar}>{t.calendar}</button>}
                </div>
                <div><button disabled={busy} onClick={() => setEditor(entry)} data-tip={t.edit} title={t.edit}>{t.edit}</button><button disabled={busy} onClick={() => void mutate(entry.id)} data-tip={t.remove} title={t.remove}>{t.remove}</button></div>
              </li>
            ))}</ul>
          </section>
          <aside className="workspace-sheet activity">
            <h2>{t.recent}</h2>
            {!sorted.length && <p>{t.empty}</p>}
            <ul>{sorted.slice(0, 5).map((entry) => <li key={entry.id}><time dateTime={entry.date}>{entry.date}</time><span>{title(entry)}</span></li>)}</ul>
            {!!entries.length && (confirmDelete ? <div role="group" aria-label={lang === 'hi' ? 'सभी रिकॉर्ड हटाएँ?' : 'Delete all entries?'}><span>{lang === 'hi' ? 'सभी रिकॉर्ड हटाएँ?' : 'Delete all entries?'}</span> <button disabled={busy} onClick={() => setConfirmDelete(false)}>{lang === 'hi' ? 'रद्द करें' : 'Cancel'}</button> <button disabled={busy} onClick={() => { setConfirmDelete(false); void mutate(undefined); }}>{lang === 'hi' ? 'हटाने की पुष्टि करें' : 'Confirm delete'}</button></div> : <button disabled={busy} onClick={() => setConfirmDelete(true)} data-tip={t.clear} title={t.clear}>{t.clear}</button>)}
          </aside>
        </div>
        {mode === 'private' && <Suspense fallback={<p role="status">{t.waiting}</p>}><Reports lang={lang} /></Suspense>}
      </>}
    </main>
  );
}
