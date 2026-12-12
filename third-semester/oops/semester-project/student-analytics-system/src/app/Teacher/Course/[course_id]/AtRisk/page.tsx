// app/Teacher/Course/[course_id]/atRisk/page.tsx
// At-Risk Students Page - Shows students below 40%

"use client"

import { useState, useEffect } from "react"
import TeacherNavbar from "@/Components/TeacherNavBar"
import StatCard from "@/Components/StatCard"
import { getTeacherDetails, getCourseDetails, getAtRiskStudents } from "@/lib/api"


type TeacherDetails = {
  teacherName: string
  departmentName: string
}

type CourseDetails = {
  course_id: number
  course_code: string
  title: string
  dept_name: string
  semester: number
  academic_year: string
}

type AtRiskStudent = {
  reg_id: string
  name: string
  avg_marks: number
  total_assessments: number
  failed_assessments: number
  weakest_type: string // Example: "Lab" - Kis me sabse weak hai
}

export default function AtRiskPage() {
  const [courseId, setCourseId] = useState<string>("")
  const [teacherDetails, setTeacherDetails] = useState<TeacherDetails | null>(null)
  const [courseDetails, setCourseDetails] = useState<CourseDetails | null>(null)
  const [atRiskStudents, setAtRiskStudents] = useState<AtRiskStudent[]>([])

  // Step 1 - Course ID from URL - /Teacher/Course/5/atRisk -> 5
  useEffect(() => {
    const parts = window.location.pathname.split("/")
    const id = parts[3] // ["", "Teacher", "Course", "5", "atRisk"]
    setCourseId(id)
  }, [])

  // Step 2 - Teacher details for Navbar
  useEffect(() => {
    const loadTeacherDetails = async () => {
      const response = await getTeacherDetails()
      setTeacherDetails(response)
    }
    loadTeacherDetails()
  }, [])

  // Step 3 - Course details
  useEffect(() => {
    if (!courseId) return
    const loadCourseDetails = async () => {
      const response = await getCourseDetails(courseId)
      setCourseDetails(response)
    }
    loadCourseDetails()
  }, [courseId])

  // Step 4 - At-Risk students - When courseId is available
  useEffect(() => {
    if (!courseId) return
    const loadAtRisk = async () => {
      const response = await getAtRiskStudents(courseId)
      setAtRiskStudents(response)
    }
    loadAtRisk()
  }, [courseId])

  // Go to single student page for this student
  function handleViewStudent(reg_id: string) {
    window.location.href = `/Teacher/Course/${courseId}/singleStudent?reg_id=${reg_id}`
  }

  return (
    <div className="w-full min-h-screen bg-red-50 flex flex-col">
      {/* Navbar - Same, no change */}
      {teacherDetails && (
        <TeacherNavbar
          teacherName={teacherDetails.teacherName}
          departmentName={teacherDetails.departmentName}
        />
      )}

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Header - Red theme because this is warning page */}
        {courseDetails && (
          <div className="bg-white rounded-3xl shadow-xl p-5 flex flex-col gap-1 border-t-4 border-red-500">
            <h1 className="text-2xl font-bold text-slate-900">
              At-Risk Students - {courseDetails.title}
            </h1>
            <p className="text-sm text-slate-500">
              {courseDetails.course_code} • {courseDetails.dept_name} • Semester {courseDetails.semester} • Students below 40% need attention
            </p>
          </div>
        )}

        {/* StatCard - How many at-risk */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StatCard label="At-Risk Students" value={`${atRiskStudents.length}`} />
          <StatCard label="Threshold" value="Below 40%" />
        </div>

        {/* No at-risk message - Good news */}
        {atRiskStudents.length === 0 && (
          <div className="bg-white rounded-3xl shadow-xl p-6 text-center">
            <p className="text-2xl">🎉</p>
            <p className="font-bold text-green-600 mt-2">Great! No At-Risk Students</p>
            <p className="text-sm text-slate-500 mt-1">
              All students are above 40% in this course.
            </p>
          </div>
        )}

        {/* At-Risk Students List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {atRiskStudents.map((student) => (
            <div
              key={student.reg_id}
              onClick={() => handleViewStudent(student.reg_id)}
              className="bg-white rounded-3xl shadow-xl p-5 flex flex-col gap-3 cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all border-t-4 border-red-500"
            >
              {/* Name + RegId */}
              <div>
                <h2 className="font-bold text-lg text-slate-900">{student.name}</h2>
                <p className="text-sm text-slate-500">{student.reg_id}</p>
              </div>

              {/* Average - Big red */}
              <div className="flex items-center justify-between bg-red-50 rounded-2xl px-4 py-3">
                <span className="text-sm text-slate-600">Average</span>
                <span className="font-bold text-xl text-red-600">{student.avg_marks}%</span>
              </div>

              {/* Details */}
              <div className="flex flex-col gap-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Failed Assessments</span>
                  <span className="font-medium">{student.failed_assessments} / {student.total_assessments}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Weakest In</span>
                  <span className="font-medium">{student.weakest_type}</span>
                </div>
              </div>

              <button className="w-full bg-red-50 text-red-600 py-2.5 rounded-xl text-sm font-semibold">
                View Full Progress →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}