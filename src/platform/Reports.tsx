import { useEffect, useState, type FormEvent } from 'react';
import type { Lang } from '../lib/filters';

type Report = { id: string; name: string; category: string; note: string; mime: string; created_at: string };
const endpoint = '/api/workspace/reports';

export default function Reports({ lang }: { lang: Lang }) {
  const tr = (en: string, hi: string) => lang === 'hi' ? hi : en;
  const [items, setItems] = useState<Report[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [preview, setPreview] = useState<{ name: string; url: string } | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const categories = [
    ['lab', tr('Lab', 'प्रयोगशाला')], ['imaging', tr('Imaging', 'इमेजिंग')], ['other', tr('Other', 'अन्य')],
  ];
  const visible = items.filter((item) => (!category || item.category === category)
    && (item.name + ' ' + item.note).toLowerCase().includes(query.trim().toLowerCase()));

  async function load(signal?: AbortSignal) {
    const response = await fetch(endpoint, { signal, cache: 'no-store' });
    if (!response.ok) throw new Error();
    const result: Report[] = await response.json();
    if (!signal?.aborted) setItems(result);
  }
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, []);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview.url); }, [preview]);

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get('file');
    if (!(file instanceof File) || !file.size || file.size > 512 * 1024) {
      setError(true);
      return;
    }
    setBusy(true);
    setError(false);
    try {
      const response = await fetch(endpoint, {
        method: 'POST', body: file, headers: {
          'content-type': file.type, 'x-report-name': encodeURIComponent(file.name),
          'x-report-category': String(data.get('category')), 'x-report-note': encodeURIComponent(String(data.get('note'))),
        },
      });
      if (!response.ok) throw new Error();
      await load();
      form.reset();
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  async function act(report: Report, action: 'preview' | 'download' | 'delete') {
    if (action === 'delete' && !window.confirm(tr('Delete this report?', 'यह रिपोर्ट हटाएँ?'))) return;
    setBusy(true);
    setError(false);
    try {
      const response = await fetch(`${endpoint}/${report.id}`, { method: action === 'delete' ? 'DELETE' : 'GET', cache: 'no-store' });
      if (!response.ok) throw new Error();
      if (action === 'delete') {
        setItems((previous) => previous.filter((item) => item.id !== report.id));
        setPreview(null);
      } else {
        const url = URL.createObjectURL(await response.blob());
        if (action === 'preview') setPreview({ url, name: report.name });
        else {
          const link = document.createElement('a');
          link.href = url;
          link.download = report.name;
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
      }
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return <section className="workspace-sheet reports">
    <h2>{tr('Health reports', 'स्वास्थ्य रिपोर्ट')}</h2>
    <p>{tr('Upload a PDF, JPEG or PNG up to 512 KB. Image previews are available here. PDFs download to your device.', '512 KB तक की PDF, JPEG या PNG अपलोड करें। तस्वीरें यहाँ देख सकते हैं। PDF आपके डिवाइस पर डाउनलोड होगी।')}</p>
    {error && <p role="alert">{tr('The request failed. Check that the file is supported, your limit allows it, and your session is active.', 'अनुरोध पूरा नहीं हुआ। फ़ाइल का प्रकार, अपलोड सीमा और सत्र जाँचें।')}</p>}
    <form className="workspace-form" onSubmit={upload}>
      <label>{tr('Report file', 'रिपोर्ट फ़ाइल')}<input type="file" name="file" accept="application/pdf,image/jpeg,image/png" required /></label>
      <label>{tr('Category', 'श्रेणी')}<select name="category">{categories.map(([key, label]) => <option value={key} key={key}>{label}</option>)}</select></label>
      <label className="wide">{tr('Notes', 'नोट्स')}<textarea name="note" rows={2} maxLength={500} /></label>
      <div className="wide"><button disabled={busy} className="platform-button">{tr('Upload report', 'रिपोर्ट अपलोड करें')}</button></div>
    </form>
    <div className="workspace-form">
      <label>{tr('Search reports', 'रिपोर्ट खोजें')}<input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <label>{tr('Filter category', 'श्रेणी से छाँटें')}<select value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="">{tr('All categories', 'सभी श्रेणियाँ')}</option>{categories.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select></label>
    </div>
    {preview && <figure><img src={preview.url} alt={preview.name} /><button onClick={() => setPreview(null)}>{tr('Close preview', 'पूर्वावलोकन बंद करें')}</button></figure>}
    <ul className="workspace-entries">{visible.map((item) => <li key={item.id}>
      <div><b>{item.name}</b><p>{categories.find(([key]) => item.category === key)?.[1]} · {item.created_at.slice(0, 10)}</p>{item.note && <p>{item.note}</p>}</div>
      <div>
        {item.mime.startsWith('image/') && <button disabled={busy} onClick={() => void act(item, 'preview')}>{tr('Preview', 'देखें')}</button>}
        <button disabled={busy} onClick={() => void act(item, 'download')}>{tr('Download', 'डाउनलोड करें')}</button>
        <button disabled={busy} onClick={() => void act(item, 'delete')}>{tr('Delete', 'हटाएँ')}</button>
      </div>
    </li>)}</ul>
    {!visible.length && <p>{tr('No matching reports.', 'कोई रिपोर्ट नहीं मिली।')}</p>}
  </section>;
}
