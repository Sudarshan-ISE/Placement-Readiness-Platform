// Validation utilities for placement readiness platform
// Enforces strict data model and edge case handling

// Canonical skill category keys (camelCase)
export const SKILL_KEYS = ['coreCS', 'languages', 'web', 'data', 'cloud', 'testing', 'other']

// Map old/display keys to canonical keys
const OLD_TO_CANONICAL = {
  'Core CS': 'coreCS',
  'Languages': 'languages',
  'Web': 'web',
  'Data': 'data',
  'Cloud/DevOps': 'cloud',
  'Testing': 'testing',
  'Other': 'other',
  coreCS: 'coreCS',
  languages: 'languages',
  web: 'web',
  data: 'data',
  cloud: 'cloud',
  testing: 'testing',
  other: 'other'
}

// Display labels for UI
export const SKILL_DISPLAY_LABELS = {
  coreCS: 'Core CS',
  languages: 'Languages',
  web: 'Web',
  data: 'Data',
  cloud: 'Cloud/DevOps',
  testing: 'Testing',
  other: 'Other'
}

// Default skills when extraction returns empty
export const DEFAULT_OTHER_SKILLS = [
  'Communication',
  'Problem solving',
  'Basic coding',
  'Projects'
]

// Standard analysis entry schema (canonical)
export const ANALYSIS_SCHEMA = {
  id: 'string (timestamp)',
  createdAt: 'ISO string',
  company: 'string | ""',
  role: 'string | ""',
  jdText: 'string',
  extractedSkills: {
    coreCS: 'string[]',
    languages: 'string[]',
    web: 'string[]',
    data: 'string[]',
    cloud: 'string[]',
    testing: 'string[]',
    other: 'string[]'
  },
  roundMapping: [{ roundTitle: 'string', focusAreas: 'string[]', whyItMatters: 'string' }],
  checklist: [{ roundTitle: 'string', items: 'string[]' }],
  plan7Days: [{ day: 'number', focus: 'string', tasks: 'string[]' }],
  questions: 'string[]',
  baseScore: 'number',
  skillConfidenceMap: '{ [skill]: "know" | "practice" }',
  finalScore: 'number',
  updatedAt: 'string'
}

// Validate JD text length
export function validateJDLength(jdText) {
  if (!jdText || typeof jdText !== 'string') {
    return { valid: false, error: 'JD text is required', warning: null }
  }

  const trimmed = jdText.trim()

  if (trimmed.length < 50) {
    return {
      valid: false,
      error: 'JD must be at least 50 characters',
      warning: null
    }
  }

  if (trimmed.length < 200) {
    return {
      valid: true,
      error: null,
      warning: 'This JD is too short to analyze deeply. Paste full JD for better output.'
    }
  }

  return { valid: true, error: null, warning: null }
}

// Validate company name
export function validateCompanyName(company) {
  if (!company) return { valid: true, value: '' }
  const trimmed = String(company).trim().substring(0, 100)
  return { valid: true, value: trimmed }
}

// Validate role name
export function validateRoleName(role) {
  if (!role) return { valid: true, value: '' }
  const trimmed = String(role).trim().substring(0, 100)
  return { valid: true, value: trimmed }
}

// Normalize extracted skills to canonical schema
function normalizeExtractedSkills(skills) {
  const canonical = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloud: [],
    testing: [],
    other: []
  }

  if (!skills || typeof skills !== 'object') return canonical

  for (const [key, items] of Object.entries(skills)) {
    const canonicalKey = OLD_TO_CANONICAL[key] || 'other'
    if (Array.isArray(items) && canonicalKey in canonical) {
      canonical[canonicalKey] = items.slice(0, 50).map(s => String(s).substring(0, 50))
    }
  }

  return canonical
}

// Handle empty skills: populate other with defaults
export function ensureSkillsWithDefaults(skills) {
  const canonical = normalizeExtractedSkills(skills)
  const totalSkills = Object.values(canonical).flat().length

  if (totalSkills === 0) {
    canonical.other = [...DEFAULT_OTHER_SKILLS]
  }

  return canonical
}

// Validate extracted skills structure (returns canonical format)
export function validateExtractedSkills(skills) {
  return ensureSkillsWithDefaults(skills)
}

// Validate score
export function validateScore(score) {
  const num = Number(score)
  if (isNaN(num)) return 50
  return Math.max(0, Math.min(100, Math.round(num)))
}

// Validate skill confidence map
export function validateSkillConfidenceMap(map) {
  if (!map || typeof map !== 'object') return {}

  const validated = {}
  for (const [skill, confidence] of Object.entries(map)) {
    if (confidence === 'know' || confidence === 'practice') {
      validated[String(skill).substring(0, 50)] = confidence
    }
  }
  return validated
}

// Normalize roundMapping from various formats
function normalizeRoundMapping(data) {
  const raw = data.roundMapping || data.companyIntel?.roundFlow || []

  if (!Array.isArray(raw)) return []

  return raw.map((r) => {
    if (r.roundTitle && Array.isArray(r.focusAreas) && r.whyItMatters) {
      return { roundTitle: r.roundTitle, focusAreas: r.focusAreas, whyItMatters: r.whyItMatters }
    }
    // companyIntel format: { number, name, focus, why, duration }
    return {
      roundTitle: r.name || r.roundTitle || 'Round',
      focusAreas: Array.isArray(r.focusAreas) ? r.focusAreas : [r.focus || ''],
      whyItMatters: r.why || r.whyItMatters || ''
    }
  })
}

// Normalize checklist from various formats
function normalizeChecklist(data) {
  const raw = data.checklist || []

  if (!Array.isArray(raw)) return []

  return raw.map((c) => ({
    roundTitle: c.roundTitle || c.round || 'Round',
    items: Array.isArray(c.items) ? c.items : []
  }))
}

// Normalize plan7Days from plan or plan7Days
function normalizePlan7Days(data) {
  const raw = data.plan7Days || data.plan || []

  if (!Array.isArray(raw)) return []

  return raw.map((p) => ({
    day: Number(p.day) || 0,
    focus: String(p.focus || p.topic || ''),
    tasks: Array.isArray(p.tasks) ? p.tasks : []
  })).filter((p) => p.day >= 1 && p.day <= 7)
}

// Build complete standardized entry (canonical schema)
export function buildStandardizedEntry(data) {
  const now = new Date().toISOString()

  const jdValidation = validateJDLength(data.jdText)
  if (!jdValidation.valid) {
    throw new Error(jdValidation.error)
  }

  const skills = ensureSkillsWithDefaults(data.extractedSkills || {})
  const confidenceMap = validateSkillConfidenceMap(data.skillConfidenceMap || {})

  // finalScore: baseScore + skillConfidenceMap adjustments only
  const baseScore = validateScore(data.baseScore ?? 50)
  let finalScore = baseScore
  Object.values(confidenceMap).forEach((conf) => {
    if (conf === 'know') finalScore += 2
    if (conf === 'practice') finalScore -= 2
  })
  finalScore = Math.max(0, Math.min(100, finalScore))

  return {
    id: data.id || Date.now().toString(),
    createdAt: data.createdAt || now,
    company: validateCompanyName(data.company).value,
    role: validateRoleName(data.role).value,
    jdText: String(data.jdText).trim(),
    extractedSkills: skills,
    roundMapping: normalizeRoundMapping(data),
    checklist: normalizeChecklist(data),
    plan7Days: normalizePlan7Days(data),
    questions: Array.isArray(data.questions)
      ? data.questions.slice(0, 10).map((q) => String(q))
      : [],
    baseScore,
    skillConfidenceMap: confidenceMap,
    finalScore,
    updatedAt: data.updatedAt || now,
    // Preserve companyIntel for UI (not part of canonical schema but used by Results)
    companyIntel: data.companyIntel || null
  }
}

// Safe JSON parse with validation; returns { entries, corruptedCount }
export function safeParseHistory(jsonString) {
  let corruptedCount = 0

  try {
    const data = JSON.parse(jsonString)
    if (!Array.isArray(data)) return { entries: [], corruptedCount: 0 }

    const entries = data
      .map((entry) => {
        try {
          return buildStandardizedEntry(entry)
        } catch (e) {
          corruptedCount++
          console.warn('Skipped corrupted entry:', e)
          return null
        }
      })
      .filter((entry) => entry !== null)

    return { entries, corruptedCount }
  } catch (e) {
    console.error('Failed to parse history:', e)
    return { entries: [], corruptedCount: 0 }
  }
}

// Validate complete analysis object
export function validateAnalysisObject(analysis) {
  const errors = []
  const warnings = []

  if (!analysis.id) errors.push('Missing id')
  if (!analysis.createdAt) errors.push('Missing createdAt')
  if (!analysis.jdText) errors.push('Missing jdText')
  if (typeof analysis.baseScore !== 'number') errors.push('Invalid baseScore')
  if (typeof analysis.finalScore !== 'number') errors.push('Invalid finalScore')

  const skillCount = Object.values(analysis.extractedSkills || {}).flat().length
  if (skillCount === 0) warnings.push('No skills detected, using defaults')

  return { valid: errors.length === 0, errors, warnings }
}
