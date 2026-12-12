// app/Teacher/Course/[course_id]/page.tsx
// Course Detail Page - Navbar same, course info page ke andar

"use client"

import { useState, useEffect } from "react"
import TeacherNavbar from "@/Components/TeacherNavBar"
import { getTeacherDetails, getCourseDetails } from "@/lib/api"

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
  at_risk_count: number
}

type ActionCard = {
  title: string
  description: string
  icon: string
  buttonText: string
  path: string
  isDanger: boolean
}

export default function CourseDetailPage() {
  const [courseId, setCourseId] = useState<string>("")
  const [teacherDetails, setTeacherDetails] = useState<TeacherDetails | null>(null)
  const [courseDetails, setCourseDetails] = useState<CourseDetails | null>(null)

  // Step 1 - Course ID from URL - Example: /Teacher/Course/5 -> 5
  useEffect(() => {
    const parts = window.location.pathname.split("/")
    const id = parts[parts.length - 1]
    setCourseId(id)
  }, [])

  // Step 2 - Teacher details - For Navbar - Same as Home Page
  useEffect(() => {
    const loadTeacherDetails = async () => {
      const response = await getTeacherDetails()
      setTeacherDetails(response)
    }
    loadTeacherDetails()
  }, [])

  // Step 3 - Course details - When courseId is available
  useEffect(() => {
    if (!courseId) return
    const loadCourseDetails = async () => {
      const response = await getCourseDetails(courseId)
      setCourseDetails(response)
    }
    loadCourseDetails()
  }, [courseId])

  function handleOpenAction(path: string) {
    window.location.href = `/Teacher/Course/${courseId}/${path}`
  }

  const actionCards: ActionCard[] = [
    {
      title: "Add Assessment",
      description: "Add quizzes, assignments, labs, mid and final assessments for this course.",
      icon: "📝",
      buttonText: "Add New Assessment",
      path: "AddAssessment",
      isDanger: false,
    },
    {
      title: "Upload Assessment Marks",
      description: "Upload marks from CSV / Excel for any assessment in this course.",
      icon: "📤",
      buttonText: "Upload Marks",
      path: "UploadMarks",
      isDanger: false,
    },
    {
      title: "Analyze Overall Progress",
      description: "See class average, pass %, topper, weakest assessment and progress graph.",
      icon: "📊",
      buttonText: "View Overall Progress",
      path: "OverallProgress",
      isDanger: false,
    },
    {
      title: "Analyze Single Student Progress",
      description: "Search by RegId or name and see one student's full progress and graph.",
      icon: "👤",
      buttonText: "Search Student",
      path: "SingleStudent",
      isDanger: false,
    },
    {
      title: "At-Risk Students",
      description: `${courseDetails?.at_risk_count || 0} students below 40% — Requires Attention.`,
      icon: "⚠️",
      buttonText: "View At-Risk Students",
      path: "AtRisk",
      isDanger: true,
    },
  ]

  return (
    <div className="w-full min-h-screen bg-indigo-100 flex flex-col">
      {/* Navbar - SAME AS HOME PAGE - No change, only 2 props */}
      {teacherDetails && (
        <TeacherNavbar
          teacherName={teacherDetails.teacherName}
          departmentName={teacherDetails.departmentName}
        />
      )}

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Course Header - INSIDE PAGE, NOT IN NAVBAR */}
        {courseDetails && (
          <div className="bg-white rounded-3xl shadow-xl p-5 flex flex-col gap-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h1 className="text-2xl font-bold text-slate-900">
                {courseDetails.title} - {courseDetails.dept_name} - Semester {courseDetails.semester}
              </h1>
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full w-fit">
                {courseDetails.course_code} • {courseDetails.academic_year}
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Course Detail View • Student Performance Analytics
            </p>
          </div>
        )}

        {/* 5 Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {actionCards.map((card) => (
            <div
              key={card.title}
              onClick={() => handleOpenAction(card.path)}
              className={`bg-white rounded-3xl shadow-xl p-5 flex flex-col gap-4 cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all ${
                card.isDanger ? "border-t-4 border-red-500" : "border-t-4 border-indigo-600"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="text-4xl">{card.icon}</span>
                {card.isDanger && (
                  <span className="bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full">
                    ATTENTION
                  </span>
                )}
              </div>
              <div>
                <h2 className="font-bold text-lg text-slate-900">{card.title}</h2>
                <p className="text-sm text-slate-500 mt-1">{card.description}</p>
              </div>
              <button
                className={`w-full py-3 rounded-xl text-sm font-semibold ${
                  card.isDanger ? "bg-red-50 text-red-600" : "bg-indigo-50 text-indigo-600"
                }`}
              >
                {card.buttonText} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}