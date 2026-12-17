// app/HOD/PendingApprovals/page.tsx
// HOD Pending Approvals - Naye teachers ko ACTIVE / REJECTED karna
// Signup se teacher PENDING me aata hai - HOD yahan se approve karega

"use client"

import { useState, useEffect } from "react"
import HodNavbar from "@/Components/HodNavBar"
import { getHODDetails, getPendingTeachers, updateTeacherStatus } from "@/lib/api"

type HODDetails = {
  hodName: string
  departmentName: string
}

// Pending teacher - TEACHER + ACCOUNTS table se aayega
// Status = PENDING wale hi aayenge
type PendingTeacher = {
  teacher_id: number
  name: string
  email: string
  contact: string
  department_name: string
  role: string // FACULTY ya HOD
  status: string // PENDING
}

export default function PendingApprovalsPage() {
  // HOD details - For Navbar
  const [hodDetails, setHODDetails] = useState<HODDetails | null>(null)

  // Pending teachers list
  const [pendingTeachers, setPendingTeachers] = useState<PendingTeacher[]>([])

  // Step 1 - HOD details - Only once - Cookie se HOD ID
  useEffect(() => {
    const loadHODDetails = async () => {
      const response = await getHODDetails()
      setHODDetails(response)
    }
    loadHODDetails()
  }, [])

  // Step 2 - Pending teachers list - Only once
  useEffect(() => {
    const loadPending = async () => {
      const response = await getPendingTeachers()
      setPendingTeachers(response)
    }
    loadPending()
  }, [])

  // When HOD clicks ACTIVE / REJECTED button
  async function handleStatusChange(teacher_id: number, newStatus: string) {
    const response = await updateTeacherStatus(teacher_id, newStatus)

    if (response.success) {
      // List se hata do - Kyunki ab ye pending nahi raha
      setPendingTeachers((prev) => prev.filter((t) => t.teacher_id !== teacher_id))
    }
  }

  // Back button - Go to HOD Home
  function handleBack() {
    window.location.href = "/HOD/Home"
  }

  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar - Already made - No change */}
      {hodDetails && (
        <HodNavbar
          hodName={hodDetails.hodName}
          departmentName={hodDetails.departmentName}
        />
      )}

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Top Row - Heading + Back + Count */}
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-blue-800">
            Pending Approvals - {pendingTeachers.length}
          </h1>
          <button
            onClick={handleBack}
            className="bg-white border border-slate-300 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold hover:bg-slate-100"
          >
            ← Back
          </button>
        </div>

        {/* No pending message */}
        {pendingTeachers.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <p className="text-slate-500">No pending approvals. All teachers are approved.</p>
          </div>
        )}

        {/* Pending Teachers List */}
        <div className="flex flex-col gap-4">
          {pendingTeachers.map((teacher) => (
            <div
              key={teacher.teacher_id}
              className="bg-white rounded-2xl shadow-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-200"
            >
              {/* Left - Teacher Info */}
              <div className="flex flex-col gap-1">
                <p className="font-bold text-lg text-slate-900">{teacher.name}</p>
                <p className="text-sm text-slate-500">{teacher.email} • {teacher.contact}</p>
                <p className="text-sm text-slate-500">
                  Department: {teacher.department_name} • Role: {teacher.role}
                </p>
                <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full w-fit">
                  {teacher.status}
                </span>
              </div>

              {/* Right - Approve / Reject Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleStatusChange(teacher.teacher_id, "ACTIVE")}
                  className="bg-green-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700"
                >
                  Approve ✓
                </button>
                <button
                  onClick={() => handleStatusChange(teacher.teacher_id, "REJECTED")}
                  className="bg-red-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-700"
                >
                  Reject ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}