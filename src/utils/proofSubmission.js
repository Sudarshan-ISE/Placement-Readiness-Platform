// Proof & Final Submission for Placement Readiness Platform
// Stored in localStorage under prp_final_submission

import { isAllTestsPassed } from './testChecklist'

const STORAGE_KEY = 'prp_final_submission'
const STEP_IDS = ['1', '2', '3', '4', '5', '6', '7', '8']

// URL validation
function isValidHttpUrl(str) {
  if (!str || typeof str !== 'string') return false
  const trimmed = str.trim()
  if (!trimmed) return false
  try {
    const url = new URL(trimmed)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function validateLovableLink(url) {
  return isValidHttpUrl(url)
}

export function validateGithubLink(url) {
  if (!isValidHttpUrl(url)) return false
  try {
    const u = new URL(url.trim())
    return u.hostname.includes('github.com')
  } catch {
    return false
  }
}

export function validateDeployedUrl(url) {
  return isValidHttpUrl(url)
}

export function getProofSubmission() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultSubmission()
    const parsed = JSON.parse(raw)
    return { ...getDefaultSubmission(), ...parsed }
  } catch (e) {
    return getDefaultSubmission()
  }
}

function getDefaultSubmission() {
  return {
    steps: {},
    lovableProjectLink: '',
    githubRepositoryLink: '',
    deployedUrl: ''
  }
}

export function setStepCompleted(stepId, completed) {
  const data = getProofSubmission()
  data.steps = data.steps || {}
  data.steps[stepId] = !!completed
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  return data
}

export function setProofLinks(links) {
  const data = getProofSubmission()
  if (links.lovableProjectLink !== undefined) data.lovableProjectLink = String(links.lovableProjectLink).trim()
  if (links.githubRepositoryLink !== undefined) data.githubRepositoryLink = String(links.githubRepositoryLink).trim()
  if (links.deployedUrl !== undefined) data.deployedUrl = String(links.deployedUrl).trim()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  return data
}

export function getAllStepsCompleted() {
  const data = getProofSubmission()
  const steps = data.steps || {}
  return STEP_IDS.every((id) => !!steps[id])
}

export function getAllLinksValid() {
  const data = getProofSubmission()
  return (
    validateLovableLink(data.lovableProjectLink) &&
    validateGithubLink(data.githubRepositoryLink) &&
    validateDeployedUrl(data.deployedUrl)
  )
}

export function isShippedStatus() {
  return isAllTestsPassed() && getAllStepsCompleted() && getAllLinksValid()
}

export function getFinalSubmissionText() {
  const data = getProofSubmission()
  const lovable = data.lovableProjectLink || '[Not set]'
  const github = data.githubRepositoryLink || '[Not set]'
  const deployed = data.deployedUrl || '[Not set]'

  return `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${lovable}
GitHub Repository: ${github}
Live Deployment: ${deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`
}

export { STEP_IDS }
