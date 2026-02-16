// localStorage key for history
const HISTORY_KEY = 'placement_prep_history'

import { buildStandardizedEntry, safeParseHistory } from './validation'

// Track if there were corrupted entries
let corruptedEntriesSkipped = 0

export function getCorruptedEntriesCount() {
  return corruptedEntriesSkipped
}

export function resetCorruptedEntriesCount() {
  corruptedEntriesSkipped = 0
}

export function getHistory() {
  try {
    const data = localStorage.getItem(HISTORY_KEY)
    if (!data) return []

    const { entries, corruptedCount } = safeParseHistory(data)
    corruptedEntriesSkipped = corruptedCount

    return entries
  } catch (e) {
    console.error('Failed to load history:', e)
    return []
  }
}

export function saveAnalysis(analysisData) {
  try {
    // Validate and standardize the entry
    const entry = buildStandardizedEntry({
      ...analysisData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    })

    const history = getHistory()
    history.unshift(entry) // Add to beginning
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
    return entry
  } catch (e) {
    console.error('Failed to save analysis:', e)
    return null
  }
}

export function getAnalysisById(id) {
  try {
    const history = getHistory()
    const entry = history.find(entry => entry.id === id)
    
    if (!entry) return null
    
    // Validate it's still proper format
    return buildStandardizedEntry(entry)
  } catch (e) {
    console.error('Failed to get analysis:', e)
    return null
  }
}


export function deleteAnalysisById(id) {
  try {
    const history = getHistory()
    const filtered = history.filter(entry => entry.id !== id)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered))
    return true
  } catch (e) {
    console.error('Failed to delete analysis:', e)
    return false
  }
}

export function updateAnalysisById(id, updates) {
  try {
    const history = getHistory()
    const entryIndex = history.findIndex(entry => entry.id === id)
    
    if (entryIndex === -1) return null
    
    const updated = {
      ...history[entryIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    }
    
    // Validate the update
    const validatedEntry = buildStandardizedEntry(updated)
    
    history[entryIndex] = validatedEntry
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
    return validatedEntry
  } catch (e) {
    console.error('Failed to update analysis:', e)
    return null
  }
}

export function clearHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY)
    corruptedEntriesSkipped = 0
    return true
  } catch (e) {
    console.error('Failed to clear history:', e)
    return false
  }
}
