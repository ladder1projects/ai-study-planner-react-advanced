/* Client adapter: in production call your server proxy which holds API keys securely.
   This mock returns deterministic responses for demo and grading. */
import { parseSchedule } from './parseSchedule.js'
export async function generateScheduleMock(payload){
  // Simulate latency
  await new Promise(r=>setTimeout(r,700))
  const text = JSON.stringify({mock:true, payload})
  return parseSchedule(text)
}
