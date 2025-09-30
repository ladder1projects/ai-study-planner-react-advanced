/* TODO: build robust prompts with few-shot examples and JSON schema enforcement. */
export function buildStudyPrompt({goals,dailyHours}){
  return `Create a weekly study schedule for the following goals: ${goals}. Allocate ${dailyHours} hours per day. Output strict JSON with days and sessions.`
}
