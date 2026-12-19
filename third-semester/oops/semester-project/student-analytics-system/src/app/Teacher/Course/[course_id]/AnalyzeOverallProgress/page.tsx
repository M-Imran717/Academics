// app/Teacher/Course/[course_id]/overallProgress/page.tsx
// Overall Progress Page - Class average, pass/fail, graph, table

"use client"

import { useState, useEffect } from "react"
import TeacherNavbar from "@/Components/TeacherNavBar"
import StatCard from "@/Components/StatCard"
import GraphSection from "@/Components/GraphSection"
import SimpleTable from "@/Components/SimpleTable"
import { getTeacherDetails, getCourseDetails, getOverallProgress } from "@/lib/api"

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

type AssessmentProgress = {
  assessment_id: number
  type: string
  number: number
  total_marks: number
  avg_marks: number
  highest_marks: number
  lowest_marks: number
}

type OverallProgressData = {
  class_average: number
  pass_count: number
  fail_count: number
  total_students: number
  topper_name: string
  topper_marks: number
  assessments: AssessmentProgress[]
  graph_image_url: string
  pass_fail_graph_url: string
}

export default function OverallProgressPage() {
  const [courseId, setCourseId] = useState<string>("")
  const [teacherDetails, setTeacherDetails] = useState<TeacherDetails | null>(null)
  const [courseDetails, setCourseDetails] = useState<CourseDetails | null>(null)
  const [progress, setProgress] = useState<OverallProgressData | null>(null)
  const [selectedGraph, setSelectedGraph] = useState<string>("Average Trend")

  // Step 1 - Course ID from URL - /Teacher/Course/5/overallProgress -> 5
  useEffect(() => {
    const parts = window.location.pathname.split("/")
    const id = parts[3] // ["", "Teacher", "Course", "5", "overallProgress"]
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

  // Step 4 - Overall progress - When courseId is available
  useEffect(() => {
    if (!courseId) return
    const loadProgress = async () => {
      const response = await getOverallProgress(courseId)
      setProgress(response)
    }
    loadProgress()
  }, [courseId])

  return (
    <div className="w-full min-h-screen bg-indigo-100 flex flex-col">
      {/* Navbar - Same, no change */}
      {teacherDetails && (
        <TeacherNavbar
          teacherName={teacherDetails.teacherName}
          departmentName={teacherDetails.departmentName}
        />
      )}

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Header */}
        {courseDetails && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Overall Progress - {courseDetails.title}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {courseDetails.course_code} • {courseDetails.dept_name} • Semester {courseDetails.semester} • {courseDetails.academic_year}
            </p>
          </div>
        )}

        {/* No data message */}
        {!progress && (
          <p className="text-sm text-slate-500 text-center py-10">
            No progress data yet. Please add assessments and upload marks first.
          </p>
        )}

        {progress && (
          <>
            {/* 4 StatCards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Class Average" value={`${progress.class_average}%`} />
              <StatCard label="Pass Students" value={`${progress.pass_count} / ${progress.total_students}`} />
              <StatCard label="Fail Students" value={`${progress.fail_count} / ${progress.total_students}`} />
              <StatCard label="Topper" value={`${progress.topper_name} - ${progress.topper_marks}%`} />
            </div>

            {/* Graph Section - Backend se image aayegi */}
            <GraphSection
              options={["Average Trend", "Pass / Fail"]}
              selected={selectedGraph}
              onSelect={setSelectedGraph}
              imageUrl={selectedGraph === "Pass / Fail" ? progress.pass_fail_graph_url : progress.graph_image_url}
            />

            {/* Table - One row per assessment */}
            <SimpleTable
              headers={["Assessment", "Total Marks", "Average", "Highest", "Lowest"]}
              rows={progress.assessments.map((a) => [
                `${a.type} ${a.number}`,
                String(a.total_marks),
                `${a.avg_marks}%`,
                String(a.highest_marks),
                String(a.lowest_marks),
              ])}
            />
          </>
        )}
      </div>
    </div>
  )
}
