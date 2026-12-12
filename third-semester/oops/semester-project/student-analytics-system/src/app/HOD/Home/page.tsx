// app/HOD/Home/page.tsx
// HOD Home Page - Department Overall Progress + Select Semester + Pending + Assign
// Navbar and StatCard are already made - We reuse them

"use client"

import { useState, useEffect } from "react"
import HodNavbar from "@/Components/HodNavBar"
import StatCard from "@/Components/StatCard"
import { getHODDetails, getHODDepartmentStats, getSemesterWisePerformance, getPendingCount } from "@/lib/api"

// Type for HOD details - For Navbar - Comes from TEACHER table where role = HOD
type HODDetails = {
  hodName: string
  departmentName: string
}

// Type for top 4 cards - Department Overall Progress
type DepartmentStats = {
  total_students: number
  avg_percentage: number
  passing_percentage: number
  fail_percentage: number
}

// Type for one semester card - Comes from STUDENT + RESULT table
type SemesterCard = {
  semester: number
  total_students: number
  avg_marks: number
}

export default function HODHomePage() {
  // HOD details - For Navbar
  const [hodDetails, setHODDetails] = useState<HODDetails | null>(null)

  // Department stats - For top 4 StatCards
  const [deptStats, setDeptStats] = useState<DepartmentStats | null>(null)

  // Semester list - For 8 semester cards
  const [semesterData, setSemesterData] = useState<SemesterCard[]>([])

  // Pending count - For yellow banner
  const [pendingCount, setPendingCount] = useState<number>(0)

  // Step 1 - HOD details - Only once - Cookie se HOD ID aayegi
  useEffect(() => {
    const loadHODDetails = async () => {
      const response = await getHODDetails()
      setHODDetails(response)
    }
    loadHODDetails()
  }, [])

  // Step 2 - Department stats - Only once
  // Example: Total 1200, Avg 68%, Pass 84%, Fail 16%
  useEffect(() => {
    const loadDeptStats = async () => {
      const response = await getHODDepartmentStats()
      setDeptStats(response)
    }
    loadDeptStats()
  }, [])

  // Step 3 - Semester-wise data - Only once
  // Example: 8 semesters - Har semester ka students + avg
  useEffect(() => {
    const loadSemesterData = async () => {
      const response = await getSemesterWisePerformance()
      setSemesterData(response)
    }
    loadSemesterData()
  }, [])

  // Step 4 - Pending count - Only once
  // Example: 3 teachers PENDING me hain
  useEffect(() => {
    const loadPendingCount = async () => {
      const response = await getPendingCount()
      setPendingCount(response.pending_count)
    }
    loadPendingCount()
  }, [])

  // When HOD clicks a semester card, go to semester detail page
  function handleOpenSemester(semester: number) {
    window.location.href = `/HOD/Semester/${semester}`
  }

  // When HOD clicks yellow banner, go to Pending Approvals page
  function handleOpenPending() {
    window.location.href = "/HOD/PendingApprovals"
  }

  // When HOD clicks blue button, go to Assign Course page - NEW
  function handleOpenAssign() {
    window.location.href = "/HOD/AssignCourse"
  }

  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar - Already made - No change - Only 2 props */}
      {hodDetails && (
        <HodNavbar
          hodName={hodDetails.hodName}
          departmentName={hodDetails.departmentName}
        />
      )}

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-8">
        {/* Heading - Department Overall Progress */}
        {hodDetails && (
          <h1 className="text-2xl font-bold text-blue-800">
            {hodDetails.departmentName} Department - Overall Progress
          </h1>
        )}

        {/* Pending Approvals Banner - Only show when pending > 0 */}
        {pendingCount > 0 && (
          <div
            onClick={handleOpenPending}
            className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-yellow-100 transition-all"
          >
            <p className="font-semibold text-yellow-800">
              ⚠️ {pendingCount} New Teacher Approval Pending
            </p>
            <span className="bg-yellow-500 text-white text-sm font-bold px-4 py-2 rounded-full shrink-0">
              View →
            </span>
          </div>
        )}

        {/* Assign Course Button - NEW - Hamesha dikhega */}
        <div
          onClick={handleOpenAssign}
          className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-blue-100 transition-all"
        >
          <p className="font-semibold text-blue-800">
            📚 Assign Course to Teacher
          </p>
          <span className="bg-blue-600 text-white text-sm font-bold px-4 py-2 rounded-full shrink-0">
            Assign →
          </span>
        </div>

        {/* Top 4 StatCards - Already made component */}
        {deptStats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Students in Department" value={`${deptStats.total_students}`} />
            <StatCard label="Average Percentage" value={`${deptStats.avg_percentage}%`} />
            <StatCard label="Passing Percentage" value={`${deptStats.passing_percentage}%`} />
            <StatCard label="Fail Percentage" value={`${deptStats.fail_percentage}%`} />
          </div>
        )}

        {/* Select Semester Heading */}
        <h2 className="text-2xl font-bold text-blue-800">Select Semester</h2>

        {/* 8 Semester Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {semesterData.map((sem) => (
            <div
              key={sem.semester}
              onClick={() => handleOpenSemester(sem.semester)}
              className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-2 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all border border-slate-200"
            >
              {/* Book Icon - Top left, like in image */}
              <span className="text-2xl">📖</span>
              <h3 className="font-bold text-xl text-blue-900 text-center">
                Semester {sem.semester}
              </h3>
              <p className="text-sm text-slate-700 text-center">
                Students: {sem.total_students}
              </p>
              <p className="text-sm text-slate-700 text-center">
                Avg: {sem.avg_marks}%
              </p>
            </div>
          ))}
        </div>

        {/* No data message */}
        {semesterData.length === 0 && (
          <p className="text-sm text-slate-500 text-center py-6">
            No semester data found.
          </p>
        )}
      </div>
    </div>
  )
}