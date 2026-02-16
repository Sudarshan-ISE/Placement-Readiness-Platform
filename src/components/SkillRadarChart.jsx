const data = [
  { skill: 'DSA', score: 75 },
  { skill: 'System Design', score: 60 },
  { skill: 'Communication', score: 80 },
  { skill: 'Resume', score: 85 },
  { skill: 'Aptitude', score: 70 }
]

const RADIUS = 80
const CENTER_X = 120
const CENTER_Y = 120

function polarToCartesian(angle, distance) {
  const radian = (angle * Math.PI) / 180
  return {
    x: CENTER_X + distance * Math.cos(radian - Math.PI / 2),
    y: CENTER_Y + distance * Math.sin(radian - Math.PI / 2)
  }
}

export default function SkillRadarChart() {
  const angleSlice = (360 / data.length)
  
  // Generate grid circles
  const gridCircles = [20, 40, 60, 80].map(r => (
    <circle
      key={`grid-${r}`}
      cx={CENTER_X}
      cy={CENTER_Y}
      r={r}
      fill="none"
      stroke="#e5e7eb"
      strokeWidth="1"
    />
  ))

  // Generate axis lines and labels
  const axes = data.map((item, idx) => {
    const angle = angleSlice * idx
    const point = polarToCartesian(angle, RADIUS)
    const labelPoint = polarToCartesian(angle, RADIUS + 25)
    
    return (
      <g key={`axis-${idx}`}>
        <line
          x1={CENTER_X}
          y1={CENTER_Y}
          x2={point.x}
          y2={point.y}
          stroke="#e5e7eb"
          strokeWidth="1"
        />
        <text
          x={labelPoint.x}
          y={labelPoint.y}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-xs font-medium fill-gray-700"
        >
          {item.skill}
        </text>
      </g>
    )
  })

  // Generate data polygon
  const dataPoints = data.map((item, idx) => {
    const angle = angleSlice * idx
    const distance = (item.score / 100) * RADIUS
    return polarToCartesian(angle, distance)
  })

  const polygonPath = dataPoints.reduce((path, point, idx) => {
    return idx === 0 ? `M ${point.x} ${point.y}` : `${path} L ${point.x} ${point.y}`
  }, '') + ' Z'

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative">
        <svg width="280" height="280" viewBox="0 0 280 280">
          {/* Grid circles */}
          {gridCircles}

          {/* Axes */}
          {axes}

          {/* Data polygon */}
          <path
            d={polygonPath}
            fill="#7c3aed"
            fillOpacity="0.2"
            stroke="#7c3aed"
            strokeWidth="2"
          />

          {/* Data points */}
          {dataPoints.map((point, idx) => (
            <circle
              key={`point-${idx}`}
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#7c3aed"
              stroke="white"
              strokeWidth="2"
            />
          ))}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full mt-4 flex items-center gap-2">
          <div className="w-3 h-3 bg-primary-600 rounded-sm"></div>
          <span className="text-xs text-gray-600">Skill Score</span>
        </div>
      </div>
    </div>
  )
}
