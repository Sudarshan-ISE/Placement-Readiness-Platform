import { useState, useEffect } from 'react'
import { Clock, ArrowRight } from 'lucide-react'
import CircularProgress from '../components/CircularProgress'
import SkillRadarChart from '../components/SkillRadarChart'
import ProgressBar from '../components/ProgressBar'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const daysWithActivity = [true, true, false, true, true, true, false]

const assessments = [
  { title: 'DSA Mock Test', date: 'Tomorrow', time: '10:00 AM' },
  { title: 'System Design Review', date: 'Wed', time: '2:00 PM' },
  { title: 'HR Interview Prep', date: 'Friday', time: '11:00 AM' }
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's your placement readiness overview.</p>
      </div>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Readiness */}
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Overall Readiness</h2>
          <div className="flex flex-col items-center justify-center py-8">
            <CircularProgress score={72} maxScore={100} />
            <p className="text-gray-600 text-sm mt-4">Readiness Score</p>
          </div>
        </div>

        {/* Skill Breakdown */}
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Skill Breakdown</h2>
          <div className="flex items-center justify-center h-64">
            <SkillRadarChart />
          </div>
        </div>
      </div>

      {/* Continue Practice */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Continue Practice</h2>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">Dynamic Programming</h3>
            <p className="text-gray-600 text-sm mt-1">Last practiced 2 hours ago</p>
            <div className="mt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Progress</span>
                <span className="text-sm text-gray-600">3 / 10</span>
              </div>
              <ProgressBar current={3} total={10} />
            </div>
          </div>
          <button className="ml-6 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 flex items-center gap-2">
            Continue
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* 2-Column Grid for Goals and Assessments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Goals */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Weekly Goals</h2>
          
          {/* Problems Solved */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Problems Solved</span>
              <span className="text-sm font-semibold text-gray-900">12 / 20</span>
            </div>
            <ProgressBar current={12} total={20} />
          </div>

          {/* Day Activity Circles */}
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Daily Activity</p>
            <div className="flex justify-between gap-2">
              {days.map((day, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                      daysWithActivity[idx]
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    {daysWithActivity[idx] ? '✓' : '-'}
                  </div>
                  <span className="text-xs text-gray-600">{day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Assessments */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Upcoming Assessments</h2>
          
          <div className="space-y-4">
            {assessments.map((assessment, idx) => (
              <div key={idx} className="flex items-start gap-4 pb-4 border-b border-gray-200 last:border-b-0 last:pb-0">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="text-primary-600" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-900">{assessment.title}</h3>
                  <p className="text-xs text-gray-600 mt-1">
                    {assessment.date} at {assessment.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
