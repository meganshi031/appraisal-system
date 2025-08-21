"use client"

import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
     

      <div className="flex pt-10 justify-center min-h-[calc(100vh-100px)] p-6">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-light text-gray-300 mb-2">Employee Appraisal System</h1>
            <p className="text-gray-600">Choose your role to continue</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/employ-details" className="group">
              <div className="bg-white border border-gray-200 rounded p-6 text-center hover:border-gray-700 hover:shadow-sm transition-all duration-200">
                <div className="w-12 h-12 bg-blue-900 rounded flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-gray-900 mb-2">Employee</h2>
                <p className="text-gray-600 text-sm">Submit assessments and track reviews</p>
              </div>
            </Link>

            <Link href="/manager" className="group">
              <div className="bg-white border border-gray-200 rounded p-6 text-center hover:border-blue-900 hover:shadow-sm transition-all duration-200">
                <div className="w-12 h-12 bg-blue-900 rounded flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-gray-900 mb-2">Manager</h2>
                <p className="text-gray-600 text-sm">Review assessments and provide ratings</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
