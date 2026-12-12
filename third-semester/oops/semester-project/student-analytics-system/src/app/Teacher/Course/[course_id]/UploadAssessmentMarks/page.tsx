// app/Teacher/Course/[course_id]/uploadMarks/page.tsx
// Upload Assessment Marks Page - Teacher uploads marks for one assessment

"use client"

import { useState, useEffect } from "react"
import TeacherNavbar from "@/Components/TeacherNavBar"
import Dropdown from "@/Components/DropDown"
import InputField from "@/Components/InputField"
import PrimaryButton from "@/Components/PrimaryButton"
import { getTeacherDetails, getCourseDetails, getAssessmentsByCourse, getEnrolledStudents, uploadMarks } from "@/lib/api"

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

type Assessment = {
  assessment_id: number
  type: string
  number: number
  total_marks: number
}

type Student = {
  reg_id: string
  name: string
}

// Marks for one student - reg_id + obtained_marks
type StudentMark = {
  reg_id: string
  obtained_marks: string
}

export default function UploadMarksPage() {
  const [courseId, setCourseId] = useState<string>("")
  const [teacherDetails, setTeacherDetails] = useState<TeacherDetails | null>(null)
  const [courseDetails, setCourseDetails] = useState<CourseDetails | null>(null)

  // Assessments list - For Dropdown
  const [assessments, setAssessments] = useState<Assessment[]>([])
  const [selectedAssessmentId, setSelectedAssessmentId] = useState<string>("")

  // Students list - For Table
  const [students, setStudents] = useState<Student[]>([])
  // Marks - Key is reg_id, value is marks
  const [marks, setMarks] = useState<StudentMark[]>([])
  const [message, setMessage] = useState<string>("")

  // Step 1 - Course ID from URL - /Teacher/Course/5/uploadMarks -> 5
  useEffect(() => {
    const parts = window.location.pathname.split("/")
    const id = parts[3] // ["", "Teacher", "Course", "5", "uploadMarks"]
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

  // Step 4 - Assessments + Students - When courseId is available
  useEffect(() => {
    if (!courseId) return
    const loadData = async () => {
      // Get assessments for this course - For Dropdown
      const assessmentList = await getAssessmentsByCourse(courseId)
      setAssessments(assessmentList)
      if (assessmentList.length > 0) {
        setSelectedAssessmentId(String(assessmentList[0].assessment_id))
      }

      // Get enrolled students - For Table
      const studentList = await getEnrolledStudents(courseId)
      setStudents(studentList)
      // Make empty marks list - Every student starts with ""
      const initialMarks = studentList.map((s: Student) => ({
        reg_id: s.reg_id,
        obtained_marks: "",
      }))
      setMarks(initialMarks)
    }
    loadData()
  }, [courseId])

  // When teacher types marks for one student
  function handleMarkChange(reg_id: string, value: string) {
    setMarks((prev) =>
      prev.map((m) => (m.reg_id === reg_id ? { ...m, obtained_marks: value } : m))
    )
  }

  // Selected assessment's total marks - For validation
  const selectedAssessment = assessments.find((a) => String(a.assessment_id) === selectedAssessmentId)

  // Save all marks - Send to backend
  async function handleSaveMarks() {
    if (!selectedAssessmentId) {
      setMessage("Please select an assessment.")
      return
    }

    // Convert marks to numbers - Filter empty
    const marksToSend = marks
      .filter((m) => m.obtained_marks !== "")
      .map((m) => ({
        reg_id: m.reg_id,
        assessment_id: Number(selectedAssessmentId),
        obtained_marks: Number(m.obtained_marks),
      }))

    const response = await uploadMarks(marksToSend)
    if (response.success) {
      setMessage(`Success! ${marksToSend.length} students marks saved.`)
    } else {
      setMessage("Failed to save marks. Try again.")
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

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Header */}
        {courseDetails && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Upload Marks - {courseDetails.title}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {courseDetails.course_code} • {courseDetails.dept_name} • Semester {courseDetails.semester}
            </p>
          </div>
        )}

        {/* Assessment Dropdown */}
        <div className="bg-white rounded-3xl shadow-xl p-5 flex flex-col gap-4">
          <Dropdown
            label="Select Assessment"
            name="assessment"
            value={selectedAssessmentId}
            options={assessments.map((a) => String(a.assessment_id))}
            // Dropdown shows IDs, but we want to show "Quiz 1 - 20 Marks"
            // For now we use IDs, later we will make a better dropdown
            onChange={setSelectedAssessmentId}
          />
          {selectedAssessment && (
            <p className="text-sm text-slate-600">
              Selected: {selectedAssessment.type} {selectedAssessment.number} • Total Marks: {selectedAssessment.total_marks}
            </p>
          )}
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-3xl shadow-xl p-5 flex flex-col gap-4">
          <h2 className="font-bold text-lg">Students - {students.length}</h2>

          {/* No students message */}
          {students.length === 0 && (
            <p className="text-sm text-slate-500 text-center py-6">No students enrolled in this course.</p>
          )}

          {/* One row per student */}
          {students.map((student) => {
            const mark = marks.find((m) => m.reg_id === student.reg_id)
            return (
              <div key={student.reg_id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <p className="font-medium text-slate-900">{student.name}</p>
                  <p className="text-xs text-slate-500">{student.reg_id}</p>
                </div>
                <div className="w-full sm:w-40">
                  <InputField
                    label={`Marks / ${selectedAssessment?.total_marks || ""}`}
                    name={`marks-${student.reg_id}`}
                    type="number"
                    value={mark?.obtained_marks || ""}
                    onChange={(value) => handleMarkChange(student.reg_id, value)}
                    placeholder="0"
                  />
                </div>
              </div>
            )
          })}

          {message && <p className="text-sm text-center text-green-600 font-medium">{message}</p>}

          <PrimaryButton text="Save All Marks" onClick={handleSaveMarks} />
        </div>
      </div>
    </div>
  )
}