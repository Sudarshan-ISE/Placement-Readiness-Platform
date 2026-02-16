import { useState, useEffect } from 'react'
import { CheckSquare, Square, AlertTriangle, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react'
import { getTestChecklist, setTestChecked, resetTestChecklist, getPassedCount, TEST_IDS } from '../utils/testChecklist'

const TESTS = [
  { id: TEST_IDS[0], label: 'JD required validation works', hint: 'Submit Analyze form with empty JD. Expect "JD text is required" error.' },
  { id: TEST_IDS[1], label: 'Short JD warning shows for <200 chars', hint: 'Enter 50–199 chars in JD. Expect amber warning before submit.' },
  { id: TEST_IDS[2], label: 'Skills extraction groups correctly', hint: 'Paste a full JD, run analysis. Check Results page for categorized skills (Core CS, Web, etc.).' },
  { id: TEST_IDS[3], label: 'Round mapping changes based on company + skills', hint: 'Analyze a JD for "Google" vs "Startup XYZ". Compare Expected Interview Flow sections.' },
  { id: TEST_IDS[4], label: 'Score calculation is deterministic', hint: 'Run same JD twice. Both analyses should have same baseScore.' },
  { id: TEST_IDS[5], label: 'Skill toggles update score live', hint: 'On Results page, toggle skill confidence. Score bar updates immediately.' },
  { id: TEST_IDS[6], label: 'Changes persist after refresh', hint: 'Toggle skills, refresh page. Skill states and score should persist.' },
  { id: TEST_IDS[7], label: 'History saves and loads correctly', hint: 'Create 2+ analyses. Go to History. All should appear; delete works.' },
  { id: TEST_IDS[8], label: 'Export buttons copy the correct content', hint: 'Click Copy 7-Day Plan, Copy Checklist, Copy Questions. Paste elsewhere and verify content.' },
  { id: TEST_IDS[9], label: 'No console errors on core pages', hint: 'Open DevTools Console. Visit Landing, Analyze, Results, History. No red errors.' }
]

export default function TestChecklist() {
  const [state, setState] = useState({})
  const [expandedHint, setExpandedHint] = useState(null)

  useEffect(() => {
    setState(getTestChecklist())
  }, [])

  const passed = getPassedCount()

  const handleToggle = (id) => {
    const next = { ...state, [id]: !state[id] }
    setTestChecked(id, next[id])
    setState(next)
  }

  const handleReset = () => {
    resetTestChecklist()
    setState({})
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Test Checklist</h1>
          <p className="text-gray-600 mt-1">Verify core functionality before shipping.</p>
        </div>
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg font-medium transition"
        >
          <RotateCcw size={18} />
          Reset checklist
        </button>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <p className="text-xl font-semibold text-gray-900">
          Tests Passed: {passed} / 10
        </p>
        {passed < 10 && (
          <div className="mt-3 flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-amber-800 font-medium">Fix issues before shipping.</p>
          </div>
        )}
        {passed === 10 && (
          <p className="mt-2 text-sm text-green-600 font-medium">All tests passed. Ready to ship.</p>
        )}
      </div>

      {/* Checklist */}
      <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-100">
        {TESTS.map((test) => (
          <div key={test.id} className="p-4 hover:bg-gray-50/50 transition">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => handleToggle(test.id)}
                className="mt-0.5 text-primary-600 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-200 rounded"
                aria-label={state[test.id] ? 'Uncheck' : 'Check'}
              >
                {state[test.id] ? (
                  <CheckSquare size={24} className="text-green-600" />
                ) : (
                  <Square size={24} className="text-gray-400" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <label
                  className={`block font-medium cursor-pointer select-none ${
                    state[test.id] ? 'text-gray-700 line-through' : 'text-gray-900'
                  }`}
                  onClick={() => handleToggle(test.id)}
                >
                  {test.label}
                </label>
                {test.hint && (
                  <div className="mt-2">
                    <button
                      type="button"
                      onClick={() => setExpandedHint(expandedHint === test.id ? null : test.id)}
                      className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                    >
                      How to test
                      {expandedHint === test.id ? (
                        <ChevronUp size={14} />
                      ) : (
                        <ChevronDown size={14} />
                      )}
                    </button>
                    {expandedHint === test.id && (
                      <p className="mt-1.5 text-sm text-gray-600 bg-gray-50 rounded p-2 border border-gray-100">
                        {test.hint}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
