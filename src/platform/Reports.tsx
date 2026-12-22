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
  const [error, setError] = useState<'size' | 'format' | 'session' | 'network' | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const categories = [
    ['lab', tr('Lab', 'प्रयोगशाला')], ['imaging', tr('Imaging', 'इमेजिंग')], ['other', tr('Other', 'अन्य')],
  ];
  const visible = items.filter((item) => (!category || item.category === category)
    && (item.name + ' ' + item.note).toLowerCase().includes(query.trim().toLowerCase()));

  async function load(signal?: AbortSignal) {
    const response = await fetch(endpoint, { signal, cache: 'no-store' });
    if (!response.ok) throw new Error(response.status === 401 ? 'session' : 'network');
    const result: Report[] = await response.json();
    if (!signal?.aborted) setItems(result);
  }
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).catch((cause: unknown) => { if (!controller.signal.aborted) setError(cause instanceof Error && cause.message === 'session' ? 'session' : 'network'); });
    return () => controller.abort();
  }, []);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview.url); }, [preview]);

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get('file');
    if (!(file instanceof File) || !file.size || !['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
      setError('format');
      return;
    }
    if (file.size > 512 * 1024) { setError('size'); return; }
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(endpoint, {
        method: 'POST', body: file, headers: {
          'content-type': file.type, 'x-report-name': encodeURIComponent(file.name),
          'x-report-category': String(data.get('category')), 'x-report-note': encodeURIComponent(String(data.get('note'))),
        },
      });
      if (!response.ok) throw new Error(response.status === 401 ? 'session' : 'network');
      await load();
      form.reset();
    } catch (cause) {
      setError(cause instanceof Error && cause.message === 'session' ? 'session' : 'network');
    } finally {
      setBusy(false);
    }
  }

  async function act(report: Report, action: 'preview' | 'download' | 'delete') {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(`${endpoint}/${report.id}`, { method: action === 'delete' ? 'DELETE' : 'GET', cache: 'no-store' });
      if (!response.ok) throw new Error(response.status === 401 ? 'session' : 'network');
      if (action === 'delete') {
        setItems((previous) => previous.filter((item) => item.id !== report.id));
        setPreview(null);
        setDeleteId(null);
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
    } catch (cause) {
      setError(cause instanceof Error && cause.message === 'session' ? 'session' : 'network');
    } finally {
      setBusy(false);
    }
  }

  return <section className="workspace-sheet reports">
    <h2>{tr('Health reports', 'स्वास्थ्य रिपोर्ट')}</h2>
    <p>{tr('Upload a PDF, JPEG or PNG up to 512 KB. Image previews are available here. PDFs download to your device.', '512 KB तक की PDF, JPEG या PNG अपलोड करें। तस्वीरें यहाँ देख सकते हैं। PDF आपके डिवाइस पर डाउनलोड होगी।')}</p>
    {error && <p role="alert">{error === 'size' ? tr('File exceeds 512 KB.', 'फ़ाइल 512 KB से बड़ी है।') : error === 'format' ? tr('Unsupported file format.', 'फ़ाइल का प्रकार समर्थित नहीं है।') : error === 'session' ? tr('Session expired. Please sign in again.', 'सत्र समाप्त हुआ। फिर से साइन इन करें।') : tr('Network or server error. Please try again.', 'नेटवर्क या सर्वर में त्रुटि। फिर कोशिश करें।')}</p>}
    <form className="workspace-form" onSubmit={upload}>
      <label>{tr('Report file', 'रिपोर्ट फ़ाइल')}<input type="file" name="file" accept="application/pdf,image/jpeg,image/png" required /></label>
      <label>{tr('Category', 'श्रेणी')}<select name="category">{categories.map(([key, label]) => <option value={key} key={key}>{label}</option>)}</select></label>
      <label className="wide">{tr('Notes', 'नोट्स')}<textarea name="note" rows={2} maxLength={500} /></label>
      <div className="wide"><button disabled={busy} className="platform-button" data-tip={tr('Upload report', 'रिपोर्ट अपलोड करें')} title={tr('Upload report', 'रिपोर्ट अपलोड करें')}>{tr('Upload report', 'रिपोर्ट अपलोड करें')}</button></div>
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
        {item.mime.startsWith('image/') && <button disabled={busy} onClick={() => void act(item, 'preview')} data-tip={tr('Preview', 'देखें')} title={tr('Preview', 'देखें')}>{tr('Preview', 'देखें')}</button>}
        <button disabled={busy} onClick={() => void act(item, 'download')} data-tip={tr('Download', 'डाउनलोड करें')} title={tr('Download', 'डाउनलोड करें')}>{tr('Download', 'डाउनलोड करें')}</button>
        {deleteId === item.id ? <span>{tr('Delete this report?', 'यह रिपोर्ट हटाएँ?')} <button disabled={busy} onClick={() => setDeleteId(null)}>{tr('Cancel', 'रद्द करें')}</button> <button disabled={busy} onClick={() => void act(item, 'delete')}>{tr('Confirm delete', 'हटाने की पुष्टि करें')}</button></span> : <button disabled={busy} onClick={() => setDeleteId(item.id)} data-tip={tr('Delete', 'हटाएँ')} title={tr('Delete', 'हटाएँ')}>{tr('Delete', 'हटाएँ')}</button>}
      </div>
    </li>)}</ul>
    {!visible.length && <p>{tr('No matching reports.', 'कोई रिपोर्ट नहीं मिली।')}</p>}
  </section>;
}
