import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Loader, AlertCircle } from 'lucide-react'
import { generateAnalysis } from '../utils/skillAnalyzer'
import { generateCompanyIntel } from '../utils/companyIntel'
import { saveAnalysis } from '../utils/historyManager'
import { validateJDLength } from '../utils/validation'

export default function Analyze() {
  const navigate = useNavigate()
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [jdText, setJdText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [warning, setWarning] = useState('')

  const handleJDChange = (e) => {
    const text = e.target.value
    setJdText(text)
    
    // Show warning if JD is short
    const validation = validateJDLength(text)
    if (validation.warning) {
      setWarning(validation.warning)
    } else {
      setWarning('')
    }
  }

  const handleAnalyze = async (e) => {
    e.preventDefault()
    
    const validation = validateJDLength(jdText)
    if (!validation.valid) {
      setError(validation.error)
      return
    }

    setLoading(true)
    setError('')

    try {
      // Generate analysis
      const analysis = generateAnalysis(jdText, company, role)

      // Generate company intel and round mapping
      const companyIntel = generateCompanyIntel(company, analysis.extractedSkills)

      // Save to history and localStorage
      const savedEntry = saveAnalysis({
        company: company || 'Unknown Company',
        role: role || 'General Position',
        jdText,
        ...analysis,
        companyIntel
      })

      if (savedEntry) {
        // Navigate to results with the saved ID
        navigate(`/results/${savedEntry.id}`)
      } else {
        setError('Failed to save analysis. Please try again.')
      }
    } catch (err) {
      setError('Analysis failed. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analyze Job Description</h1>
        <p className="text-gray-600 mt-1">Paste a JD to extract skills and generate your personalized preparation plan.</p>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <form onSubmit={handleAnalyze} className="space-y-6">
          {/* Company */}
          <div>
            <label htmlFor="company" className="block text-sm font-semibold text-gray-900 mb-2">
              Company Name (Optional)
            </label>
            <input
              type="text"
              id="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g., Google, Microsoft, Amazon"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition"
            />
          </div>

          {/* Role */}
          <div>
            <label htmlFor="role" className="block text-sm font-semibold text-gray-900 mb-2">
              Job Title (Optional)
            </label>
            <input
              type="text"
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g., Software Engineer, Full Stack Developer"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition"
            />
          </div>

          {/* Job Description */}
          <div>
            <label htmlFor="jdText" className="block text-sm font-semibold text-gray-900 mb-2">
              Job Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="jdText"
              value={jdText}
              onChange={handleJDChange}
              placeholder="Paste the full job description here..."
              rows={12}
              required
              minLength={50}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition font-mono text-sm"
            />
            <p className="text-xs text-gray-500 mt-2">
              {jdText.length} characters • Longer descriptions (800+ chars) provide better analysis
            </p>
          </div>

          {/* Short JD Warning */}
          {warning && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3">
              <AlertCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-amber-700">{warning}</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
              <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader size={20} className="animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Analyze & Generate Plan
              </>
            )}
          </button>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>💡 Tip:</strong> The more detailed the job description, the better the skill extraction and personalized recommendations. Include responsibilities, required skills, and qualifications.
            </p>
          </div>
        </form>
      </div>

      {/* Sample JD Card */}
      <div className="bg-gradient-to-br from-primary-50 to-white rounded-lg border border-primary-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Sample JD to try:</h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          "We are looking for a Full Stack Engineer with 2+ years of experience. Must have expertise in React, Node.js, and PostgreSQL. Experience with AWS, Docker, and Kubernetes is preferred. Strong DSA and system design skills required. Must understand REST APIs, GraphQL, and microservices architecture. Excellent communication skills and ability to work in agile teams."
        </p>
        <button
          onClick={() => setJdText("We are looking for a Full Stack Engineer with 2+ years of experience. Must have expertise in React, Node.js, and PostgreSQL. Experience with AWS, Docker, and Kubernetes is preferred. Strong DSA and system design skills required. Must understand REST APIs, GraphQL, and microservices architecture. Excellent communication skills and ability to work in agile teams.")}
          className="text-sm text-primary-600 hover:text-primary-700 font-semibold"
        >
          → Use this sample
        </button>
      </div>
    </div>
  )
}
