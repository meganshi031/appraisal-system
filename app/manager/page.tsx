"use client"
import { useEffect, useState } from "react"
import ManagerReview from "@/components/ManagerReview"

type Appraisal = {
  _id: string
  employeeId: string
  projects: string
  teamLeads: string
  ticketsResolved: number
  challenge: string
  overcome: string
  ratings: {
    jobKnowledge: number
    productivity: number
    problemSolving: number
    communication: number
    teamwork: number
    ownership: number
    learning: number
  }
  newSkills: string
  improvements: string
  futureSkills: string
  support: string
  comments: string
}

export default function Manager() {
  const [appraisals, setAppraisals] = useState<Appraisal[]>([])
  const [selectedAppraisal, setSelectedAppraisal] = useState<Appraisal | null>(null)
  const [loading, setLoading] = useState(true)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const fetchAppraisals = async () => {
      try {
        const res = await fetch("/api/appraisals")
        if (res.ok) {
          const data = await res.json()
          setAppraisals(data)
        }
      } catch (error) {
        console.error("Error fetching appraisals:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchAppraisals()
  }, [])

  const handleEmployeeSelect = (appraisalId: string) => {
    const selected = appraisals.find((appraisal) => appraisal._id === appraisalId)
    setSelectedAppraisal(selected || null)
    setIsExpanded(false)
  }

  const handleReviewEmployee = () => {
    setShowReviewForm(true)
  }

  const handleBackToList = () => {
    setShowReviewForm(false)
  }

  if (showReviewForm && selectedAppraisal) {
    return <ManagerReview employeeId={selectedAppraisal.employeeId} onBack={handleBackToList} />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-end">
            <img src="/company-logo.png" alt="Company Logo" className="h-10 w-auto" />
          </div>
        </div>
        <div className="flex items-center justify-center min-h-[50vh]">
          <p className="text-slate-600">Loading employee reviews...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 pb-12 pt-16 text-gray-600">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light text-slate-800 mb-2">Employee Performance Reviews</h1>
          <p className="text-slate-600">Select an employee to view their appraisal details</p>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-700 mb-2">Select Employee</label>
          <select
            onChange={(e) => handleEmployeeSelect(e.target.value)}
            value={selectedAppraisal?._id || ""}
            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all duration-200"
          >
            <option value="">Choose an employee...</option>
            {appraisals.map((appraisal) => (
              <option key={appraisal._id} value={appraisal._id}>
                Employee ID: {appraisal.employeeId}
              </option>
            ))}
          </select>
        </div>

        {appraisals.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">No employee appraisals submitted yet.</p>
          </div>
        )}

        {selectedAppraisal && (
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
            <div className="border-b border-slate-200 p-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-medium text-slate-800">Employee ID: {selectedAppraisal.employeeId}</h2>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-slate-800 transition-colors duration-200"
                  >
                    <span className="text-sm font-medium">{isExpanded ? "Hide Details" : "Show Details"}</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={handleReviewEmployee}
                    className="px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors duration-200 font-medium"
                  >
                    Review Employee
                  </button>
                </div>
              </div>
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${isExpanded ? "max-h-none opacity-100" : "max-h-0 opacity-0"}`}
            >
              <div className="p-8">
                <h3 className="text-xl font-medium text-slate-800 mb-6 border-b border-slate-200 pb-4">
                  Employee Self-Review
                </h3>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-medium text-slate-800 mb-4">Work Information</h4>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-slate-600 mb-1">Projects</label>
                          <p className="text-slate-800">{selectedAppraisal.projects}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-600 mb-1">Team Leads</label>
                          <p className="text-slate-800">{selectedAppraisal.teamLeads}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-600 mb-1">Tickets Resolved</label>
                          <p className="text-slate-800">{selectedAppraisal.ticketsResolved}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium text-slate-800 mb-4">Challenges & Growth</h4>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-slate-600 mb-1">Challenge Faced</label>
                          <p className="text-slate-800">{selectedAppraisal.challenge}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-600 mb-1">How Overcome</label>
                          <p className="text-slate-800">{selectedAppraisal.overcome}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-medium text-slate-800 mb-4">Performance Ratings</h4>
                      <div className="space-y-2">
                        {Object.entries(selectedAppraisal.ratings).map(([key, value]) => (
                          <div key={key} className="flex justify-between items-center py-2 border-b border-slate-100">
                            <span className="text-sm text-slate-600 capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </span>
                            <div className="flex items-center space-x-2">
                              <div className="flex space-x-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <div
                                    key={star}
                                    className={`w-3 h-3 rounded-full ${star <= value ? "bg-blue-900" : "bg-slate-200"}`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm font-medium text-slate-800">{value}/5</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">New Skills Acquired</label>
                      <p className="text-slate-800">{selectedAppraisal.newSkills}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">Areas for Improvement</label>
                      <p className="text-slate-800">{selectedAppraisal.improvements}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">Future Skills to Learn</label>
                      <p className="text-slate-800">{selectedAppraisal.futureSkills}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">Support Needed</label>
                      <p className="text-slate-800">{selectedAppraisal.support}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">Additional Comments</label>
                    <p className="text-slate-800">{selectedAppraisal.comments}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
