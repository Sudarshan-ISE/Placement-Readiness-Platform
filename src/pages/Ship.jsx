import { useNavigate } from 'react-router-dom'
import { Lock, Rocket, ArrowRight } from 'lucide-react'
import { isAllTestsPassed, getPassedCount } from '../utils/testChecklist'
import { isShippedStatus } from '../utils/proofSubmission'

export default function Ship() {
  const navigate = useNavigate()
  const allPassed = isAllTestsPassed()
  const passed = getPassedCount()
  const shipped = isShippedStatus()

  if (!allPassed) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg border-2 border-amber-200 p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6">
            <Lock className="text-amber-600" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Ship Locked</h1>
          <p className="text-gray-600 mb-4 max-w-md mx-auto">
            Complete all 10 tests on the Test Checklist before shipping.
          </p>
          <p className="text-sm text-amber-700 font-medium mb-6">
            Tests Passed: {passed} / 10
          </p>
          <button
            onClick={() => navigate('/prp/07-test')}
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Go to Test Checklist
            <ArrowRight size={18} />
          </button>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-sm text-amber-800 font-medium">Fix issues before shipping.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
          <Rocket className="text-green-600" size={32} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Ready to Ship</h1>
        <p className="text-gray-600 max-w-md mx-auto mb-6">
          All 10 tests have passed. The Placement Readiness Platform is verified and ready for deployment.
        </p>
        {!shipped && (
          <p className="text-sm text-amber-700 font-medium">
            Complete the Proof page (8 steps + 3 links) for Shipped status.
          </p>
        )}
      </div>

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
    </div>
  )
}
