import { useNavigate } from 'react-router-dom'
import { Code2, Video, TrendingUp } from 'lucide-react'

export default function Landing() {
  const navigate = useNavigate()

  const features = [
    {
      icon: Code2,
      title: 'Practice Problems',
      description: 'Solve coding challenges and improve your problem-solving skills'
    },
    {
      icon: Video,
      title: 'Mock Interviews',
      description: 'Experience realistic interview scenarios with instant feedback'
    },
    {
      icon: TrendingUp,
      title: 'Track Progress',
      description: 'Monitor your growth and identify areas for improvement'
    }
  ]

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-primary-600">Placement Prep</h1>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center bg-gradient-to-br from-primary-50 to-white px-6">
        <div className="max-w-2xl text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Ace Your Placement
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Practice, assess, and prepare for your dream job
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
            >
              Get Started
            </button>
            <button
              onClick={() => navigate('/analyze')}
              className="bg-white hover:bg-gray-50 text-primary-600 font-semibold py-3 px-8 rounded-lg border border-primary-600 transition duration-200"
            >
              Analyze JD Now
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div key={idx} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition duration-200">
                  <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-primary-600" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white px-6 py-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            &copy; 2026 Placement Readiness Platform. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
