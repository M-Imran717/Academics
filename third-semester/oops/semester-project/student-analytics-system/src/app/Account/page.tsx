// app/Account/page.tsx
"use client"

import PrimaryButton from "@/Components/PrimaryButton"

export default function AccountPage() {
  return (
    <div className="w-full min-h-screen bg-white flex flex-col">
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between px-4 sm:px-8 py-4 border-b">
        <h1 className="text-lg sm:text-xl font-bold">
          📊 <span className="text-blue-600">Smart</span> Analytics
        </h1>
        <div className="flex gap-2">
          <button
            onClick={() => { window.location.href = "/Account/Login" }}
            className="px-4 py-2 text-sm rounded-lg border hover:bg-gray-50"
          >
            Login
          </button>
          <button
            onClick={() => { window.location.href = "/Account/SignUp" }}
            className="px-4 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Create Account
          </button>
        </div>
      </div>

      {/* Hero — Center */}
      <div className="w-full flex flex-col items-center text-center px-4 sm:px-8 py-10 sm:py-16 gap-4">
        <p className="text-xs sm:text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
          For Teachers & HOD — KUST
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold leading-tight max-w-2xl">
          Track Every Student.
          <br />
          <span className="text-blue-600">Help Every Student Succeed.</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-xl">
          Teachers can see progress in one click. HOD can see whole department in one view.
          No more registers. No more confusion.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 mt-2 w-full sm:w-auto">
          <PrimaryButton
            text="Get Started →"
            onClick={() => { window.location.href = "/Account/SignUp" }}
          />
          <PrimaryButton
            text="Login"
            onClick={() => { window.location.href = "/Account/Login" }}
          />
        </div>
      </div>

      {/* Features — 3 Cards */}
      <div className="w-full px-4 sm:px-8 pb-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-5xl mx-auto">
        <div className="bg-gray-50 rounded-xl p-5 flex flex-col gap-2 text-left">
          <p className="text-2xl">📈</p>
          <h3 className="font-bold">Progress</h3>
          <p className="text-sm text-gray-500">Track average, pass, fail in one graph. See semester-wise growth.</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-5 flex flex-col gap-2 text-left">
          <p className="text-2xl">📝</p>
          <h3 className="font-bold">Marks</h3>
          <p className="text-sm text-gray-500">Upload marks in one click. No Excel. Marks go directly to database.</p>
        </div>
        <div className="bg-red-50 rounded-xl p-5 flex flex-col gap-2 text-left">
          <p className="text-2xl">⚠️</p>
          <h3 className="font-bold">At-Risk</h3>
          <p className="text-sm text-gray-500">Find students below 40% early. Help them before final exam.</p>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full text-center py-4 border-t text-xs text-gray-400">
        Built for KUST — Track Progress Easily
      </div>
    </div>
  )
}