"use client"
import { useEffect, useState } from "react"
import type React from "react"

export default function ManagerReviewForm({ employeeId, onBack }: { employeeId: string; onBack: () => void }) {
  const [employeeReview, setEmployeeReview] = useState<any>(null)
  const [isAccordionOpen, setIsAccordionOpen] = useState(true)
  const [managerData, setManagerData] = useState({
    managerRatings: {
      punctuality: 0,
      clientResponse: 0,
      leadership: 0,
      overallPerformance: 0,
      qualityOfWork: 0,
      dependability: 0,
    },
    managerComments: "",
  })

  useEffect(() => {
    async function fetchReview() {
      const res = await fetch(`/api/appraisals/${employeeId}`)
      const data = await res.json()
      setEmployeeReview(data)
    }
    fetchReview()
  }, [employeeId])

  const handleRatingChange = (field: keyof typeof managerData.managerRatings, value: number) => {
    setManagerData((prev) => ({
      ...prev,
      managerRatings: { ...prev.managerRatings, [field]: value },
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch(`/api/manager-reviews/${employeeId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(managerData),
    })

    if (res.ok) {
      alert("✅Manager Review Submitted!")
      onBack()
    } else {
      alert(" Failed to submit review")
    }
  }

  if (!employeeReview) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex items-center justify-center min-h-[50vh]">
          <p className="text-slate-600">Loading employee review...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="px-4 py-2 text-slate-600 hover:text-slate-800 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors duration-200"
          >
            ← Back to Reviews
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light text-slate-800 mb-2">Manager Review</h1>
          <p className="text-slate-600">Review and rate employee performance</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-8 shadow-sm mb-8">
          <button
            onClick={() => setIsAccordionOpen(!isAccordionOpen)}
            className="w-full flex items-center justify-between text-left mb-6 border-b border-slate-200 pb-4 hover:bg-slate-50 -m-2 p-2 rounded-t-lg transition-colors duration-200"
          >
            <h2 className="text-xl font-medium text-slate-800">Employee Self-Review</h2>
            <svg
              className={`w-5 h-5 text-slate-600 transition-transform duration-200 ${
                isAccordionOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              isAccordionOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Employee ID</label>
                  <p className="text-slate-800">{employeeReview.employeeId}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Projects</label>
                  <p className="text-slate-800">{employeeReview.projects}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Team Leads</label>
                  <p className="text-slate-800">{employeeReview.teamLeads}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Tickets Resolved</label>
                  <p className="text-slate-800">{employeeReview.ticketsResolved}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Challenge</label>
                  <p className="text-slate-800">{employeeReview.challenge}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">How Overcome</label>
                  <p className="text-slate-800">{employeeReview.overcome}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">New Skills</label>
                  <p className="text-slate-800">{employeeReview.newSkills}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Improvements</label>
                  <p className="text-slate-800">{employeeReview.improvements}</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Future Skills</label>
                <p className="text-slate-800">{employeeReview.futureSkills}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Support Needed</label>
                <p className="text-slate-800">{employeeReview.support}</p>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-slate-600 mb-1">Comments</label>
              <p className="text-slate-800">{employeeReview.comments}</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-8 shadow-sm text-slate-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-xl font-medium text-slate-800 border-b border-slate-200 pb-4">
              Provide Manager Review
            </h2>

            <div className="grid md:grid-cols-2 gap-6 ">
              {Object.keys(managerData.managerRatings).map((key) => (
                <div key={key} className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700 capitalize">
                    {key.replace(/([A-Z])/g, " $1")}
                  </label>
                  <select
                    value={managerData.managerRatings[key as keyof typeof managerData.managerRatings]}
                    onChange={(e) =>
                      handleRatingChange(key as keyof typeof managerData.managerRatings, Number(e.target.value))
                    }
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all duration-200"
                  >
                    <option value={0}>Select Rating</option>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num} -{" "}
                        {num === 1
                          ? "Poor"
                          : num === 2
                            ? "Fair"
                            : num === 3
                              ? "Good"
                              : num === 4
                                ? "Very Good"
                                : "Excellent"}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Manager Comments</label>
              <textarea
                value={managerData.managerComments}
                onChange={(e) => setManagerData((prev) => ({ ...prev, managerComments: e.target.value }))}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all duration-200"
                rows={4}
                placeholder="Provide detailed feedback on employee performance..."
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors duration-200"
              >
                Submit Manager Review
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
