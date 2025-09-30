/* Server proxy notes:
  POST /api/ai/generate - forward to Gemini or chosen LLM with server-side API key.
  Validate and sanitize user inputs. Return strict JSON schedule to client.
  Use rate-limiting and retry/backoff. Store logs for debugging (opt-in).
*/
