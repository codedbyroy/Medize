/** Cloudflare Worker environment bindings for Medize. */

export interface Env {
  /** D1 database binding (see wrangler.toml [[d1_databases]]). */
  DB: D1Database;
  /** Set via `wrangler var` / [vars] — non-secret configuration only. */
  APP_NAME?: string;
  APP_TAGLINE?: string;
  /** Static assets binding when deployed with Cloudflare Workers Assets. */
  ASSETS?: { fetch(request: Request): Promise<Response> };
  GROQ_API_KEY?: string;
  GEMINI_API_KEY?: string;
  OPENROUTER_API_KEY?: string;
}
