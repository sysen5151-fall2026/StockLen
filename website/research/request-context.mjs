// Internal IF.01/LF.02 metadata, never sent to external data/AI providers.
// Bump the explicit configuration version when a research policy changes.
export const RESEARCH_POLICY = Object.freeze({
  version: 'stocklens-research-2026.12.17-r1',
  benchmark: 'SPY', horizons: Object.freeze([1, 3, 5]), maxRangeDays: 31,
  newsLagDays: 7, priceBasis: 'split-adjusted-usd-close',
  eventOrder: 'absolute-relative-return', aiSchema: 'typed-evidence-v1',
});
const contextFields = Object.freeze({
  requestId: 'X-StockLens-Request-ID',
  configurationId: 'X-StockLens-Configuration-ID',
  analysisDate: 'X-StockLens-Analysis-Date',
});

export function configurationIdFor(universe) {
  // The fingerprint is an identity/checksum, not a cryptographic security claim.
  const canonical = JSON.stringify([RESEARCH_POLICY, [...universe]
    .sort((a, b) => a.ticker.localeCompare(b.ticker, 'en'))
    .map(({ ticker, name, sector }) => [ticker, name, sector])]);
  let fingerprint = 2166136261;
  for (let i = 0; i < canonical.length; i++) {
    fingerprint ^= canonical.charCodeAt(i);
    fingerprint = Math.imul(fingerprint, 16777619);
  }
  return RESEARCH_POLICY.version + '-' + (fingerprint >>> 0).toString(16).padStart(8, '0');
}

export function validResearchDate(day) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day ?? '')) return false;
  const time = new Date(day + 'T00:00:00Z');
  return Number.isFinite(+time) && time.toISOString().slice(0, 10) === day;
}

export function newResearchContext(universe, { analysisDate, workflow, symbols = [], from, to, horizon, articleId }) {
  const eligible = new Set(universe.map(stock => stock.ticker));
  if (!validResearchDate(analysisDate) || symbols.some(symbol => !eligible.has(symbol))
      || new Set(symbols).size !== symbols.length) throw new Error('Invalid research context.');
  return Object.freeze({
    requestId: globalThis.crypto.randomUUID(), configurationId: configurationIdFor(universe),
    analysisDate, workflow, symbols: Object.freeze([...symbols]), from, to, horizon, articleId,
  });
}

export function researchHeaders(context) {
  return Object.fromEntries(Object.entries(contextFields).map(([field, header]) => [header, context[field]]));
}

export function readResearchContext(headers, configurationId) {
  const entries = Object.entries(contextFields);
  const provided = entries.filter(([, header]) => headers.has(header));
  if (!provided.length) return null; // Older direct API clients remain compatible.
  const context = Object.fromEntries(entries.map(([field, header]) => [field, headers.get(header)]));
  if (provided.length !== entries.length
      || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(context.requestId ?? '')
      || !validResearchDate(context.analysisDate)) throw new Error('Incomplete or invalid research context.');
  if (context.configurationId !== configurationId) throw new Error('Research configuration has changed. Reload StockLens and retry.');
  return Object.freeze(context);
}

export function sameResearchContext(a, b) {
  return !!a && !!b && Object.keys(contextFields).every(field => a[field] === b[field]);
}

export function verifyResearchResponse(response, context) {
  const returned = Object.fromEntries(Object.entries(contextFields).map(([field, header]) => [field, response.headers.get(header)]));
  if (!sameResearchContext(context, returned)) throw new Error('Research response did not match the request. Reload or retry the current research.');
}

export function bindResearchResponse(response, context) {
  if (!context) return response;
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(researchHeaders(context))) headers.set(name, value);
  headers.set('Cache-Control', 'no-store');
  return new Response(response.body, {status:response.status, statusText:response.statusText, headers});
}

export function stampResearchResult(node, context) {
  node.setAttribute('data-request-id', context?.requestId ?? '');
  node.setAttribute('data-configuration-id', context?.configurationId ?? '');
  node.setAttribute('data-analysis-date', context?.analysisDate ?? '');
}
