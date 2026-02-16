import { useState, useEffect } from 'react'
import { Check, Circle, Copy, CheckCircle, AlertCircle } from 'lucide-react'
import {
  getProofSubmission,
  setStepCompleted,
  setProofLinks,
  validateLovableLink,
  validateGithubLink,
  validateDeployedUrl,
  isShippedStatus,
  getFinalSubmissionText,
  STEP_IDS
} from '../utils/proofSubmission'

const STEP_LABELS = {
  1: 'JD required validation',
  2: 'Short JD warning (<200 chars)',
  3: 'Skills extraction',
  4: 'Round mapping',
  5: '7-day prep plan',
  6: 'Interactive readiness scoring',
  7: 'History persistence',
  8: 'Export functionality'
}

export default function Proof() {
  const [data, setData] = useState(null)
  const [lovableLink, setLovableLink] = useState('')
  const [githubLink, setGithubLink] = useState('')
  const [deployedUrl, setDeployedUrl] = useState('')
  const [lovableError, setLovableError] = useState('')
  const [githubError, setGithubError] = useState('')
  const [deployedError, setDeployedError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const loaded = getProofSubmission()
    setData(loaded)
    setLovableLink(loaded.lovableProjectLink || '')
    setGithubLink(loaded.githubRepositoryLink || '')
    setDeployedUrl(loaded.deployedUrl || '')
  }, [])

  const handleStepToggle = (stepId) => {
    if (!data) return
    const steps = { ...(data.steps || {}), [stepId]: !data.steps?.[stepId] }
    const updated = { ...data, steps }
    setData(updated)
    setStepCompleted(stepId, updated.steps[stepId])
  }

  const handleSaveLinks = () => {
    let hasError = false
    setLovableError('')
    setGithubError('')
    setDeployedError('')

    if (!validateLovableLink(lovableLink)) {
      setLovableError('Enter a valid URL (e.g. https://...)')
      hasError = true
    }
    if (!validateGithubLink(githubLink)) {
      setGithubError('Enter a valid GitHub URL (e.g. https://github.com/...)')
      hasError = true
    }
    if (!validateDeployedUrl(deployedUrl)) {
      setDeployedError('Enter a valid URL (e.g. https://...)')
      hasError = true
    }

    if (!hasError) {
      const updated = setProofLinks({
        lovableProjectLink: lovableLink,
        githubRepositoryLink: githubLink,
        deployedUrl
      })
      setData(updated)
    }
  }

  const handleCopySubmission = () => {
    const text = getFinalSubmissionText()
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shipped = isShippedStatus()
  const stepsCompleted = Object.values(data?.steps || {}).filter(Boolean).length

  if (!data) return <div className="text-center py-12">Loading...</div>

  return (
    <div className="space-y-8">
      {/* Shipped Status */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Build Proof</h1>
        <span
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
            shipped
              ? 'bg-green-100 text-green-700'
              : 'bg-amber-100 text-amber-700'
          }`}
        >
          {shipped ? (
            <>
              <CheckCircle size={18} />
              Shipped
            </>
          ) : (
            <>
              <AlertCircle size={18} />
              In Progress
            </>
          )}
        </span>
      </div>

      {/* Completion Message (when Shipped) */}
      {shipped && (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-8">
          <p className="text-lg text-gray-800 font-medium leading-relaxed">
            You built a real product.
            <br />
            Not a tutorial. Not a clone.
            <br />
            A structured tool that solves a real problem.
            <br />
            <span className="font-semibold text-green-800">This is your proof of work.</span>
          </p>
        </div>
      )}

      {/* A) Step Completion Overview */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Step Completion Overview</h2>
        <p className="text-sm text-gray-600 mb-6">
          {stepsCompleted} / 8 steps completed
        </p>
        <ul className="space-y-3">
          {STEP_IDS.map((id) => (
            <li key={id} className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleStepToggle(id)}
                className="flex items-center gap-2 text-left flex-1 py-2 px-3 rounded-lg hover:bg-gray-50 transition"
              >
                {data.steps?.[id] ? (
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                ) : (
                  <Circle className="text-gray-300 flex-shrink-0" size={20} />
                )}
                <span className={data.steps?.[id] ? 'text-gray-700 line-through' : 'text-gray-900'}>
                  {STEP_LABELS[id]}
                </span>
              </button>
              <span className="text-xs font-medium text-gray-500">
                {data.steps?.[id] ? 'Completed' : 'Pending'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* B) Artifact Inputs */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Artifact Inputs (Required for Ship Status)</h2>
        <p className="text-sm text-gray-600 mb-6">Provide valid URLs for all three links.</p>

        <div className="space-y-5">
          <div>
            <label htmlFor="lovable" className="block text-sm font-medium text-gray-900 mb-1">
              Lovable Project Link
            </label>
            <input
              id="lovable"
              type="url"
              value={lovableLink}
              onChange={(e) => { setLovableLink(e.target.value); setLovableError('') }}
              onBlur={handleSaveLinks}
              placeholder="https://..."
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-100 ${
                lovableError ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {lovableError && <p className="mt-1 text-sm text-red-600">{lovableError}</p>}
          </div>

          <div>
            <label htmlFor="github" className="block text-sm font-medium text-gray-900 mb-1">
              GitHub Repository Link
            </label>
            <input
              id="github"
              type="url"
              value={githubLink}
              onChange={(e) => { setGithubLink(e.target.value); setGithubError('') }}
              onBlur={handleSaveLinks}
              placeholder="https://github.com/..."
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-100 ${
                githubError ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {githubError && <p className="mt-1 text-sm text-red-600">{githubError}</p>}
          </div>

          <div>
            <label htmlFor="deployed" className="block text-sm font-medium text-gray-900 mb-1">
              Deployed URL
            </label>
            <input
              id="deployed"
              type="url"
              value={deployedUrl}
              onChange={(e) => { setDeployedUrl(e.target.value); setDeployedError('') }}
              onBlur={handleSaveLinks}
              placeholder="https://..."
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-100 ${
                deployedError ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {deployedError && <p className="mt-1 text-sm text-red-600">{deployedError}</p>}
          </div>

          <button
            onClick={handleSaveLinks}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition"
          >
            Save Links
          </button>
        </div>
      </div>

      {/* Copy Final Submission */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Final Submission Export</h2>
        <button
          onClick={handleCopySubmission}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? 'Copied!' : 'Copy Final Submission'}
        </button>
      </div>
    </div>
  )
}
