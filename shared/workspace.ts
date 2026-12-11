export const metrics = {
  weight: 'kg', sleep: 'h', water: 'mL', activity: 'min',
  systolic: 'mmHg', diastolic: 'mmHg', pulse: 'bpm', glucose: 'mg/dL',
} as const;
export type Metric = keyof typeof metrics;
export type EntryInput =
  | { kind: 'metric'; date: string; metric: Metric; value: number }
  | { kind: 'medication'; date: string; title: string; detail: string; time: string; dosage?: string; status: 'planned' | 'taken' | 'missed' }
  | { kind: 'appointment'; date: string; title: string; detail: string; time: string }
  | { kind: 'journal'; date: string; title: string; detail: string; mood?: number; stress?: number; rest?: number }
  | { kind: 'emergency'; date: string; title: string; detail: string; phone: string };
export type Entry = EntryInput & { id: string };

export function isEntry(value: unknown): value is EntryInput {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Record<string, unknown>;
  const date = entry.date;
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const day = new Date(date);
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== date) return false;
  if (entry.kind === 'metric') {
    return typeof entry.metric === 'string' && Object.hasOwn(metrics, entry.metric)
      && typeof entry.value === 'number' && Number.isFinite(entry.value) && entry.value >= 0 && entry.value <= 100000;
  }
  if (typeof entry.title !== 'string' || !entry.title.trim() || entry.title.length > 120
    || typeof entry.detail !== 'string' || entry.detail.length > 2000) return false;
  if (entry.kind === 'journal') {
    return [entry.mood, entry.stress, entry.rest].every((value) =>
      value === undefined || (typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 5)
    );
  }
  if (entry.kind === 'emergency') return typeof entry.phone === 'string' && /^\+?[0-9]{7,15}$/.test(entry.phone);
  if (typeof entry.time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(entry.time)) return false;
  return entry.kind === 'appointment' || (entry.kind === 'medication'
    && (entry.dosage === undefined || (typeof entry.dosage === 'string' && entry.dosage.length <= 120))
    && ['planned', 'taken', 'missed'].includes(String(entry.status)));
}
