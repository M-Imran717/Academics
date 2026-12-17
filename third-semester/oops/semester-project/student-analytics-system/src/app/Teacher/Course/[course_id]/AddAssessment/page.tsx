// app/Teacher/Course/[course_id]/AddAssessment/page.tsx
// Add Assessment Page - Teacher adds new assessment for this course

"use client"

import { useState, useEffect } from "react"
import TeacherNavbar from "@/Components/TeacherNavBar"
import InputField from "@/Components/InputField"
import Dropdown from "@/Components/DropDown"
import PrimaryButton from "@/Components/PrimaryButton"
import { getTeacherDetails, getCourseDetails, addAssessment } from "@/lib/api"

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

export default function AddAssessmentPage() {
  const [courseId, setCourseId] = useState<string>("")
  const [teacherDetails, setTeacherDetails] = useState<TeacherDetails | null>(null)
  const [courseDetails, setCourseDetails] = useState<CourseDetails | null>(null)

  // Form states - Only 4 things user will enter
  const [type, setType] = useState<string>("Quiz")
  const [totalMarks, setTotalMarks] = useState<string>("")
  const [weightage, setWeightage] = useState<string>("")
  const [date, setDate] = useState<string>("")
  const [message, setMessage] = useState<string>("")

  // Step 1 - Course ID from URL
  useEffect(() => {
    const parts = window.location.pathname.split("/")
    // URL is /Teacher/Course/5/AddAssessment
    // parts = ["", "Teacher", "Course", "5", "AddAssessment"]
    // Course ID is at index 3
    const id = parts[3]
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

  // Step 3 - Course details for academic_year
  useEffect(() => {
    if (!courseId) return
    const loadCourseDetails = async () => {
      const response = await getCourseDetails(courseId)
      setCourseDetails(response)
    }
    loadCourseDetails()
  }, [courseId])

  // Form submit - Send only 4 user fields + course_id + academic_year
  // assessment_id and number backend will generate
  async function handleAddAssessment() {
    // Simple validation - All fields are required
    if (!totalMarks || !weightage || !date) {
      setMessage("Please fill all fields.")
      return
    }

    const response = await addAssessment({
      course_id: Number(courseId),
      type: type,
      total_marks: Number(totalMarks),
      weightage: Number(weightage),
      date: date,
      academic_year: courseDetails?.academic_year || "2025-2026",
      // number and assessment_id are NOT sent - Backend will create them
    })

    if (response.success) {
      setMessage(`Success! ${type} ${response.number} created.`)
      // Clear form
      setTotalMarks("")
      setWeightage("")
      setDate("")
    } else {
      setMessage("Failed to add assessment. Try again.")
    }
  }

  return (
    <div className="w-full min-h-screen bg-indigo-100 flex flex-col">
      {/* Navbar - Same, no change */}
      {teacherDetails && (
        <TeacherNavbar
          teacherName={teacherDetails.teacherName}
          departmentName={teacherDetails.departmentName}
        />
      )}

      <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Header - Course info inside page */}
        {courseDetails && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Add Assessment - {courseDetails.title}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {courseDetails.course_code} • {courseDetails.dept_name} • Semester {courseDetails.semester} • {courseDetails.academic_year}
            </p>
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-xl p-5 sm:p-6 flex flex-col gap-4">
          {/* Type Dropdown - User selects */}
          <Dropdown
            label="Assessment Type"
            name="type"
            value={type}
            options={["Quiz", "Assignment", "Lab Practical", "Mid Exam", "Final Exam", "Presentation"]}
            onChange={setType}
          />

          {/* Total Marks - User enters */}
          <InputField
            label="Total Marks"
            name="total_marks"
            type="number"
            value={totalMarks}
            onChange={setTotalMarks}
            placeholder="Example: 20"
          />

          {/* Weightage - User enters - In % */}
          <InputField
            label="Weightage (%)"
            name="weightage"
            type="number"
            value={weightage}
            onChange={setWeightage}
            placeholder="Example: 10"
          />

          {/* Date - User enters */}
          <InputField
            label="Date"
            name="date"
            type="date"
            value={date}
            onChange={setDate}
          />

          {/* Message */}
          {message && (
            <p className="text-sm text-center text-green-600 font-medium">{message}</p>
          )}

          {/* Button */}
          <PrimaryButton text="Add Assessment" onClick={handleAddAssessment} />
        </div>

        {/* Note - What is auto */}
        <p className="text-xs text-slate-500 text-center">
          Assessment ID and Number will be generated automatically by the system.
        </p>
      </div>
    </div>
  )
}