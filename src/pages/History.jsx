import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trash2, Eye, Calendar, Briefcase, BarChart3, AlertTriangle } from 'lucide-react'
import { getHistory, deleteAnalysisById, clearHistory, getCorruptedEntriesCount, resetCorruptedEntriesCount } from '../utils/historyManager'
import { SKILL_DISPLAY_LABELS } from '../utils/validation'

export default function History() {
  const navigate = useNavigate()
  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [corruptedCount, setCorruptedCount] = useState(0)

  useEffect(() => {
    const history = getHistory()
    setAnalyses(history.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
    setCorruptedCount(getCorruptedEntriesCount())
    resetCorruptedEntriesCount()
    setLoading(false)
  }, [])

  const handleDelete = (id) => {
    if (window.confirm('Delete this analysis?')) {
      deleteAnalysisById(id)
      setAnalyses(analyses.filter((a) => a.id !== id))
    }
  }

  const handleClearAll = () => {
    if (window.confirm('Clear all analyses? This cannot be undone.')) {
      clearHistory()
      setAnalyses([])
    }
  }

  const       filteredAnalyses =
    filter === 'all'
      ? analyses
      : filter === 'high'
      ? analyses.filter((a) => (a.finalScore ?? a.readinessScore) >= 80)
      : filter === 'medium'
      ? analyses.filter((a) => {
          const score = a.finalScore ?? a.readinessScore
          return score >= 60 && score < 80
        })
      : analyses.filter((a) => (a.finalScore ?? a.readinessScore) < 60)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analysis History</h1>
          <p className="text-gray-600 mt-1">
            {analyses.length} saved {analyses.length === 1 ? 'analysis' : 'analyses'}
          </p>
        </div>
        {analyses.length > 0 && (
          <button
            onClick={handleClearAll}
            className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg font-semibold transition"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Filter Buttons */}
      {analyses.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {[
            { value: 'all', label: 'All Analyses' },
            { value: 'high', label: '🎯 80+' },
            { value: 'medium', label: '📈 60-79' },
            { value: 'low', label: '🎓 Below 60' }
          ].map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === value
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Corrupted entry warning */}
      {corruptedCount > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3">
          <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
          <p className="text-sm text-amber-800">
            One saved entry couldn&apos;t be loaded. Create a new analysis.
          </p>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div className="text-center py-12">Loading history...</div>
      ) : analyses.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <BarChart3 size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No analyses yet</h3>
          <p className="text-gray-600 mb-6">
            Analyze your first job description to start tracking your readiness progress.
          </p>
          <button
            onClick={() => navigate('/analyze')}
            className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Create First Analysis
          </button>
        </div>
      ) : filteredAnalyses.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-600">No analyses match the selected filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAnalyses.map((analysis) => (
            <div
              key={analysis.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{analysis.role}</h3>
                  <p className="text-sm text-gray-600">{analysis.company}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary-600">{analysis.finalScore ?? analysis.readinessScore}</div>
                  <p className="text-xs text-gray-500">readiness</p>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar size={16} />
                  {new Date(analysis.createdAt).toLocaleDateString()} at{' '}
                  {new Date(analysis.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Briefcase size={16} />
                  {Object.values(analysis.extractedSkills).flat().length} skills extracted
                </div>
              </div>

              {/* Score Indicator */}
              <div className="mb-4">
                <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      (analysis.finalScore ?? analysis.readinessScore) >= 80
                        ? 'bg-green-500'
                        : (analysis.finalScore ?? analysis.readinessScore) >= 60
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${analysis.finalScore ?? analysis.readinessScore}%` }}
                  />
                </div>
              </div>

              {/* Skills Tags */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {Object.keys(analysis.extractedSkills || {})
                    .slice(0, 3)
                    .map((category) => (
                      <span
                        key={category}
                        className="inline-block px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium"
                      >
                        {(SKILL_DISPLAY_LABELS[category] || category).split(' ')[0]}
                      </span>
                    ))}
                  {Object.keys(analysis.extractedSkills || {}).length > 3 && (
                    <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                      +{Object.keys(analysis.extractedSkills || {}).length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/results/${analysis.id}`)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-primary-50 hover:bg-primary-100 text-primary-600 font-semibold py-2 px-4 rounded-lg transition"
                >
                  <Eye size={18} />
                  View
                </button>
                <button
                  onClick={() => handleDelete(analysis.id)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-lg transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg border border-primary-200 p-6 text-center">
        <p className="text-gray-700 font-semibold mb-3">Ready to analyze more JDs?</p>
        <button
          onClick={() => navigate('/analyze')}
          className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-8 rounded-lg transition"
        >
          + New Analysis
        </button>
      </div>
    </div>
  )
}
