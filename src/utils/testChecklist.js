// Test checklist for Placement Readiness Platform
// Stored in localStorage, persists across sessions

const STORAGE_KEY = 'prp_test_checklist'

const TEST_IDS = [
  'jd-required',
  'short-jd-warning',
  'skills-extraction',
  'round-mapping',
  'score-deterministic',
  'skill-toggles-score',
  'persist-refresh',
  'history-save-load',
  'export-buttons',
  'no-console-errors'
]

export function getTestChecklist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (typeof parsed !== 'object') return {}
    return parsed
  } catch (e) {
    return {}
  }
}

export function setTestChecked(id, checked) {
  const state = getTestChecklist()
  state[id] = !!checked
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  return state
}

export function toggleTest(id) {
  const state = getTestChecklist()
  state[id] = !state[id]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  return state
}

export function resetTestChecklist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({}))
  return {}
}

export function getPassedCount() {
  const state = getTestChecklist()
  return TEST_IDS.filter((id) => state[id]).length
}

export function isAllTestsPassed() {
  return getPassedCount() === TEST_IDS.length
}

export { TEST_IDS }
