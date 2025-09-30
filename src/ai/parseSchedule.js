/* Parse model output (mock). Real implementation should validate against a JSON schema (AJV) and ensure no overlaps. */
export function parseSchedule(text){
  // Mock parser: return a small deterministic schedule
  return {
    sessions: [
      {id:'s1', title:'Read Chapter 4', subject:'Calculus', start:null, end:null, durationMins:60, priority:4, notes:'Problems 1-5', status:'scheduled'}
    ]
  }
}
