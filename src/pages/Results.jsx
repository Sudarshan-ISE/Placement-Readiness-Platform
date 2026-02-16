import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { ArrowLeft, Download, Copy, Trash2, Check, AlertCircle, ChevronRight, Briefcase } from 'lucide-react'
import { getAnalysisById, deleteAnalysisById, updateAnalysisById } from '../utils/historyManager'
import { SKILL_DISPLAY_LABELS } from '../utils/validation'

export default function Results() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [skillConfidenceMap, setSkillConfidenceMap] = useState({})
  const [dynamicScore, setDynamicScore] = useState(0)
  const [copiedText, setCopiedText] = useState('')

  // Initialize analysis and skill confidence map
  useEffect(() => {
    const entry = getAnalysisById(id)
    if (entry) {
      setAnalysis(entry)
      // Load existing skill confidence or initialize
      const confidenceMap = entry.skillConfidenceMap || initializeConfidenceMap(entry.extractedSkills)
      setSkillConfidenceMap(confidenceMap)
      // Calculate dynamic score using baseScore
      calculateScore(entry.baseScore || 50, confidenceMap)
    } else {
      setError('Analysis not found')
    }
    setLoading(false)
  }, [id])

  const initializeConfidenceMap = (skills) => {
    const map = {}
    Object.values(skills).forEach(skillList => {
      skillList.forEach(skill => {
        map[skill] = 'practice' // Default: need practice
      })
    })
    return map
  }

  const calculateScore = (baseScore, confidenceMap) => {
    let score = baseScore
    Object.values(confidenceMap).forEach(confidence => {
      if (confidence === 'know') score += 2
      if (confidence === 'practice') score -= 2
    })
    score = Math.max(0, Math.min(100, score)) // clamp 0-100
    setDynamicScore(score)
  }

  const toggleSkillConfidence = (skill) => {
    const newMap = { ...skillConfidenceMap }
    newMap[skill] = newMap[skill] === 'know' ? 'practice' : 'know'
    setSkillConfidenceMap(newMap)
    calculateScore(analysis.baseScore, newMap)
    
    // Persist to localStorage
    updateAnalysisById(id, { skillConfidenceMap: newMap })
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this analysis?')) {
      deleteAnalysisById(id)
      navigate('/history')
    }
  }

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text)
    setCopiedText(label)
    setTimeout(() => setCopiedText(''), 2000)
  }

  const get7DayPlanText = () => {
    const plan = analysis.plan7Days || analysis.plan || []
    return plan
      .map((day) => `Day ${day.day}: ${day.focus}\n${(day.tasks || []).map(t => `  ✓ ${t}`).join('\n')}`)
      .join('\n\n')
  }

  const getChecklistText = () => {
    const checklist = analysis.checklist || []
    return checklist
      .map((round) => `${round.roundTitle || round.round || 'Round'}\n${(round.items || []).map(item => `  ☐ ${item}`).join('\n')}`)
      .join('\n\n')
  }

  const getQuestionsText = () => {
    return analysis.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')
  }

  const generateDownloadText = () => {
    return `
PLACEMENT READINESS ANALYSIS
Generated on: ${new Date(analysis.createdAt).toLocaleDateString()}
Last Updated: ${analysis.updatedAt ? new Date(analysis.updatedAt).toLocaleDateString() : 'Original'}

POSITION: ${analysis.role} at ${analysis.company}
CURRENT READINESS SCORE: ${dynamicScore}/100 (Base: ${analysis.baseScore})

=== EXTRACTED SKILLS & YOUR CONFIDENCE ===
${Object.entries(analysis.extractedSkills || {}).map(([category, skills]) => {
  const label = SKILL_DISPLAY_LABELS[category] || category
  return `${label}:\n${(skills || []).map(s => `  ${skillConfidenceMap[s] === 'know' ? '✓' : '✗'} ${s} (${skillConfidenceMap[s] === 'know' ? 'Know' : 'Need practice'})`).join('\n')}`
}).join('\n\n')}

=== 7-DAY PREPARATION PLAN ===
${get7DayPlanText()}

=== INTERVIEW ROUNDS CHECKLIST ===
${getChecklistText()}

=== INTERVIEW QUESTIONS (10) ===
${getQuestionsText()}
    `.trim()
  }

  const handleDownload = () => {
    const text = generateDownloadText()
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text))
    element.setAttribute('download', `${analysis.company}-${analysis.role}-analysis.txt`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  // Get weak skills (marked as "need practice")
  const getWeakSkills = () => {
    const weak = []
    Object.entries(skillConfidenceMap).forEach(([skill, confidence]) => {
      if (confidence === 'practice') weak.push(skill)
    })
    return weak.slice(0, 3) // Top 3
  }

  if (loading) {
    return <div className="text-center py-12">Loading analysis...</div>
  }

  if (error || !analysis) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => navigate('/history')}
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold"
        >
          <ArrowLeft size={20} />
          Back to History
        </button>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <p className="text-red-700">{error || 'Analysis not found'}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <button
            onClick={() => navigate('/history')}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold mb-4"
          >
            <ArrowLeft size={20} />
            Back to History
          </button>
          <h1 className="text-3xl font-bold text-gray-900">{analysis.role} at {analysis.company}</h1>
          <p className="text-gray-600 mt-1">
            Analyzed on {new Date(analysis.createdAt).toLocaleDateString()}
            {analysis.updatedAt && ` • Updated ${new Date(analysis.updatedAt).toLocaleDateString()}`}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg font-semibold transition"
            title="Download all sections as TXT"
          >
            <Download size={18} />
            Download
          </button>
          <button
            onClick={handleDelete}
            className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg font-semibold transition"
          >
            <Trash2 size={18} />
            Delete
          </button>
        </div>
      </div>

      {/* Live Readiness Score Card */}
      <div className="bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-lg p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-700 font-semibold">Your Readiness Score</p>
            <p className="text-gray-600 text-sm mt-1">Updates as skill confidence changes</p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold text-primary-600">{dynamicScore}</div>
            <p className="text-xs text-gray-600 mt-1">Base: {analysis.baseScore}</p>
          </div>
        </div>
        <div className="mt-4 bg-white rounded-full h-2 overflow-hidden">
          <div
            className="bg-primary-600 h-full transition-all duration-300"
            style={{ width: `${dynamicScore}%` }}
          />
        </div>
        <p className="text-sm text-gray-600 mt-2">
          {dynamicScore >= 80
            ? '🎯 Excellent readiness! You have strong alignment with this role.'
            : dynamicScore >= 60
            ? '📈 Good readiness. Focus on the gaps identified below.'
            : '🎓 Moderate readiness. Follow the 7-day plan to improve.'}
        </p>
      </div>

      {/* Company Intel Block */}
      {analysis.companyIntel && (
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200 p-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="text-3xl">{analysis.companyIntel.sizeIcon}</div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{analysis.companyIntel.company}</h2>
              <p className="text-gray-700 mt-1">{analysis.companyIntel.industry}</p>
              <div className="flex gap-4 mt-3 text-sm">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                  {analysis.companyIntel.size}
                </span>
                <span className="text-gray-600">{analysis.companyIntel.sizeCategory}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 mb-4 border border-blue-100">
            <h3 className="font-semibold text-gray-900 mb-2">Typical Hiring Focus</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {analysis.companyIntel.hiringFocus}
            </p>
          </div>

          <p className="text-xs text-gray-600 italic">
            💡 Demo Mode: Company intel generated heuristically based on company size and skill detection.
          </p>
        </div>
      )}

      {/* Round Mapping Timeline */}
      {analysis.companyIntel && analysis.companyIntel.roundFlow && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Expected Interview Flow</h2>
          <p className="text-sm text-gray-600 mb-6">
            Typical {analysis.company || 'company'} interview structure based on company size and your skills
          </p>

          <div className="space-y-4">
            {analysis.companyIntel.roundFlow.map((round, idx) => (
              <div key={round.number}>
                <div className="flex gap-4">
                  {/* Timeline dot and line */}
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {round.number}
                    </div>
                    {idx < analysis.companyIntel.roundFlow.length - 1 && (
                      <div className="w-1 h-12 bg-primary-200 mt-2" />
                    )}
                  </div>

                  {/* Round details */}
                  <div className="pb-6 flex-1">
                    <div className="bg-gradient-to-r from-primary-50 to-white border border-primary-100 rounded-lg p-4">
                      <h3 className="font-bold text-gray-900 text-lg">{round.name}</h3>
                      <p className="text-sm text-primary-700 font-semibold mt-1">{round.focus}</p>
                      <p className="text-sm text-gray-700 mt-2 leading-relaxed">
                        {round.why}
                      </p>
                      <p className="text-xs text-gray-500 mt-3">
                        ⏱️ Duration: {round.duration}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-900">
              <strong>📌 Note:</strong> Interview structure varies by team and hiring manager. This is a typical flow based on company size and detected skills. Prepare for multiple topics across all rounds.
            </p>
          </div>
        </div>
      )}

      {/* Key Skills with Interactive Assessment */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Key Skills Extracted</h2>
        <p className="text-sm text-gray-600 mb-4">Toggle each skill to track your confidence level</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(analysis.extractedSkills).map(([category, skills]) => (
            <div key={category}>
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {(skills || []).map((skill) => {
                  const isKnown = skillConfidenceMap[skill] === 'know'
                  return (
                    <button
                      key={skill}
                      onClick={() => toggleSkillConfidence(skill)}
                      className={`px-3 py-2 rounded-full text-sm font-medium transition ${
                        isKnown
                          ? 'bg-green-100 text-green-700 border border-green-300'
                          : 'bg-yellow-100 text-yellow-700 border border-yellow-300'
                      }`}
                      title={isKnown ? 'Mark as needing practice' : 'Mark as known'}
                    >
                      <span className="inline-block mr-1">
                        {isKnown ? '✓' : '◇'}
                      </span>
                      {skill}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-4">
          💡 Click a skill to toggle between "I know this" (green) and "Need practice" (yellow). Your score updates in real-time!
        </p>
      </div>

      {/* Export Tools */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Export & Share</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            onClick={() => copyToClipboard(get7DayPlanText(), 'plan')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition ${
              copiedText === 'plan'
                ? 'bg-green-100 text-green-700 border border-green-300'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
            }`}
          >
            {copiedText === 'plan' ? (
              <>
                <Check size={18} />
                Copied!
              </>
            ) : (
              <>
                <Copy size={18} />
                Copy 7-Day Plan
              </>
            )}
          </button>

          <button
            onClick={() => copyToClipboard(getChecklistText(), 'checklist')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition ${
              copiedText === 'checklist'
                ? 'bg-green-100 text-green-700 border border-green-300'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
            }`}
          >
            {copiedText === 'checklist' ? (
              <>
                <Check size={18} />
                Copied!
              </>
            ) : (
              <>
                <Copy size={18} />
                Copy Checklist
              </>
            )}
          </button>

          <button
            onClick={() => copyToClipboard(getQuestionsText(), 'questions')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition ${
              copiedText === 'questions'
                ? 'bg-green-100 text-green-700 border border-green-300'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
            }`}
          >
            {copiedText === 'questions' ? (
              <>
                <Check size={18} />
                Copied!
              </>
            ) : (
              <>
                <Copy size={18} />
                Copy 10 Questions
              </>
            )}
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-primary-100 text-primary-700 hover:bg-primary-200 rounded-lg font-semibold transition border border-primary-300"
          >
            <Download size={18} />
            Download as TXT
          </button>
        </div>
      </div>

      {/* 7-Day Plan */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Your 7-Day Preparation Plan</h2>
        <div className="space-y-4">
          {(analysis.plan7Days || analysis.plan || []).map((day) => (
            <div key={day.day} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  {day.day}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Day {day.day}</p>
                  <p className="text-sm text-gray-600">{day.focus}</p>
                </div>
              </div>
              <ul className="space-y-2 ml-13">
                {day.tasks.map((task, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-primary-600 font-bold mt-0.5">✓</span>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Interview Rounds Checklist */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Interview Rounds Checklist</h2>
        <div className="space-y-6">
          {(analysis.checklist || []).map((round, idx) => (
            <div key={idx} className="border-l-4 border-primary-600 pl-4">
              <h3 className="font-semibold text-gray-900 mb-3">{round.roundTitle || round.round}</h3>
              <ul className="space-y-2">
                {(round.items || []).map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      className="mt-1 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Interview Questions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Likely Interview Questions</h2>
        <div className="space-y-4">
          {analysis.questions.map((question, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4">
              <p className="font-semibold text-gray-900">
                <span className="text-primary-600 mr-2">{idx + 1}.</span>
                {question}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Action Next Box */}
      {getWeakSkills().length > 0 && (
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 border-l-4 border-orange-500 rounded-lg p-6">
          <div className="flex gap-4">
            <AlertCircle className="text-orange-600 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Action Next: Focus on These Skills</h3>
              <p className="text-sm text-gray-700 mb-3">You marked {getWeakSkills().length} skill{getWeakSkills().length !== 1 ? 's' : ''} as needing practice:</p>
              <ul className="mb-4 space-y-1">
                {getWeakSkills().map((skill) => (
                  <li key={skill} className="text-sm text-gray-700 flex items-center gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    {skill}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => window.scrollTo({ top: document.querySelector('.space-y-4')?.offsetTop || 0, behavior: 'smooth' })}
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-6 rounded-lg transition"
              >
                📅 Start Day 1 Plan Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4 pb-6">
        <button
          onClick={() => navigate('/analyze')}
          className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition"
        >
          Analyze Another JD
        </button>
        <button
          onClick={() => navigate('/history')}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 px-6 rounded-lg transition"
        >
          View History
        </button>
      </div>
    </div>
  )
}
