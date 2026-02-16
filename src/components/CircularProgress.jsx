import { useEffect, useState } from 'react'

export default function CircularProgress({ score, maxScore = 100 }) {
  const [animatedScore, setAnimatedScore] = useState(0)
  const radius = 45
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (animatedScore / maxScore) * circumference

  useEffect(() => {
    let timeout
    if (animatedScore < score) {
      timeout = setTimeout(() => {
        setAnimatedScore(prev => Math.min(prev + 2, score))
      }, 20)
    }
    return () => clearTimeout(timeout)
  }, [animatedScore, score])

  const percentage = (animatedScore / maxScore) * 100

  return (
    <div className="relative flex items-center justify-center">
      <svg width="200" height="200" className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          stroke="#e5e7eb"
          strokeWidth="8"
          fill="none"
        />
        {/* Progress circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          stroke="#7c3aed"
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.3s ease' }}
        />
      </svg>

      {/* Center text */}
      <div className="absolute flex flex-col items-center justify-center">
        <div className="text-4xl font-bold text-gray-900">{animatedScore}</div>
        <div className="text-xs text-gray-500 mt-1">/ {maxScore}</div>
      </div>
    </div>
  )
}
