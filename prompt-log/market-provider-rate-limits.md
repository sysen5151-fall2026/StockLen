# Market provider rate limits

SR-03 requires traceable, dated evidence. Reuse successful Massive responses
with bounded freshness and merge simultaneous equivalent requests. Honor the
provider retry interval after HTTP 429 and surface it through the current API.
Keep market observations, ranking and Gemini separate from quota handling.
Verify repeated historical queries and a simulated provider throttle.
