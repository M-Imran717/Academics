"use client"

import { useState, useEffect } from "react"
import TeacherNavbar from "@/Components/TeacherNavBar"
import StatCard from "@/Components/StatCard"
import GraphSection from "@/Components/GraphSection"
import SimpleTable from "@/Components/SimpleTable"
import { getTeacherDetails, getEnrolledStudents, getStudentProgress } from "@/lib/api"

type TeacherDetails = {
  teacherName: string
  departmentName: string
}

type Student = {
  regId: string
  name: string
}

type StudentAssessment = {
  type: string
  number: number
  total_marks: number
  obtained_marks: number
  percentage: number
}

type StudentProgressData = {
  student_name: string
  reg_id: string
  average: number
  assessments: StudentAssessment[]
  graph_image_url: string
}

export default function StudentProgressPage() {
  const [courseId, setCourseId] = useState<string>("")
  const [teacherDetails, setTeacherDetails] = useState<TeacherDetails | null>(null)
  const [students, setStudents] = useState<Student[]>([])
  const [selectedStudent, setSelectedStudent] = useState<string>("")
  const [progress, setProgress] = useState<StudentProgressData | null>(null)

  useEffect(() => {
    const parts = window.location.pathname.split("/")
    setCourseId(parts[3])
  }, [])

  useEffect(() => {
    const loadTeacherDetails = async () => {
      const response = await getTeacherDetails()
      setTeacherDetails(response)
    }
    loadTeacherDetails()
  }, [])

  useEffect(() => {
    if (!courseId) return
    const loadStudents = async () => {
      const response = await getEnrolledStudents(courseId)
      setStudents(response)
      if (response.length > 0) {
        setSelectedStudent(response[0].regId)
      }
    }
    loadStudents()
  }, [courseId])

  useEffect(() => {
    if (!courseId || !selectedStudent) return
    const loadProgress = async () => {
      const response = await getStudentProgress(courseId, selectedStudent)
      setProgress(response)
    }
    loadProgress()
  }, [courseId, selectedStudent])

  return (
    <div className="w-full min-h-screen bg-indigo-100 flex flex-col">
      {teacherDetails && (
        <TeacherNavbar
          teacherName={teacherDetails.teacherName}
          departmentName={teacherDetails.departmentName}
        />
      )}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        <div className="bg-white rounded-3xl shadow-xl p-5 flex flex-col gap-3">
          <h1 className="text-2xl font-bold text-slate-900">Single Student Progress</h1>
          <select
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
            className="w-full sm:w-96 border border-slate-300 rounded-xl px-3 py-3 text-sm"
          >
            {students.map((student) => (
              <option key={student.regId} value={student.regId}>
                {student.name} - {student.regId}
              </option>
            ))}
          </select>
        </div>
        {progress && progress.assessments && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              <StatCard label="Student" value={progress.student_name} />
              <StatCard label="Reg ID" value={progress.reg_id} />
              <StatCard label="Average" value={`${progress.average}%`} />
            </div>
            <GraphSection
              options={["Assessment Wise"]}
              selected="Assessment Wise"
              onSelect={() => {}}
              imageUrl={progress.graph_image_url}
            />
            <SimpleTable
              headers={["Assessment", "Total Marks", "Obtained", "Percentage"]}
              rows={progress.assessments.map((a) => [
                `${a.type} ${a.number}`,
                String(a.total_marks),
                String(a.obtained_marks),
                `${a.percentage}%`,
              ])}
            />
          </>
        )}
      </div>
    </div>
  )
}
