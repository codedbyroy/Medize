/**
 * Typed client for the Medize Worker API. Browser code only uses relative `/api/*`
 * URLs; the Vite dev server (and any reverse proxy) forwards them to the Worker.
 */
import type {
  AssistRequest,
  AssistResponse,
  Facility,
  HealthResponse,
  ListResponse,
  Paged,
  Scheme,
  StateSummary,
} from '../../shared/types';

export class ApiError extends Error {
  readonly status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

type QueryValue = string | number | undefined;

/** Builds `path?key=value…`, skipping undefined and empty values. */
export function withQuery(path: string, params: Record<string, QueryValue>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') search.set(key, String(value));
  }
  const query = search.toString();
  return query ? `${path}?${query}` : path;
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal, headers: { accept: 'application/json' } });
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok || body === null) throw new ApiError(`GET ${url} failed`, response.status);
  return body as T;
}

export const getHealth = (signal?: AbortSignal) => getJson<HealthResponse>('/api/health', signal);

export async function getStates(signal?: AbortSignal): Promise<StateSummary[]> {
  return (await getJson<ListResponse<StateSummary>>('/api/states', signal)).items;
}

export async function getSchemes(signal?: AbortSignal): Promise<Scheme[]> {
  return (await getJson<ListResponse<Scheme>>('/api/schemes', signal)).items;
}

export function getFacilities(params: Record<string, QueryValue>, signal?: AbortSignal): Promise<Paged<Facility>> {
  return getJson<Paged<Facility>>(withQuery('/api/facilities', params), signal);
}

/**
 * Body for POST /api/assist. Only non-empty context is sent, so an unset filter
 * never reaches the Worker as an empty code.
 */
export function buildAssistRequest(input: {
  question: string;
  lang: AssistRequest['lang'];
  state?: string;
  type?: string;
  schemeCode?: string;
  schemeScope?: 'state';
}): AssistRequest {
  const request: AssistRequest = { query: input.question.trim(), lang: input.lang };
  if (input.state) request.state = input.state as AssistRequest['state'];
  if (input.type) request.type = input.type as AssistRequest['type'];
  if (input.schemeCode) request.schemeCode = input.schemeCode as AssistRequest['schemeCode'];
  if (input.schemeScope === 'state') request.schemeScope = 'state';
  return request;
}

export async function askAssist(request: AssistRequest, signal?: AbortSignal): Promise<AssistResponse> {
  const response = await fetch('/api/assist', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(request),
    signal,
  });
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok || !body || typeof body !== 'object' || !('answerEn' in body)) {
    throw new ApiError('POST /api/assist failed', response.status);
  }
  return body as AssistResponse;
}
