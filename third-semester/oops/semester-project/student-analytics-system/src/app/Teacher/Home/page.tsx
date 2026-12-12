// app/Teacher/Home/page.tsx
// Teacher Home Page - Shows teacher name, department and courses

"use client"

import { useState, useEffect } from "react"
import TeacherNavbar from "@/Components/TeacherNavBar"
import Dropdown from "@/Components/DropDown"
import CourseCard from "@/Components/CourseCard"
import { getTeacherDetails, getTeacherAcademicYears, getTeacherCourses } from "@/lib/api"

// Type for teacher details - Comes from TEACHER table
type TeacherDetails = {
  name: string
  department: string
}

// Type for one course card - Comes from TEACHES + COURSE table
type TeacherCourse = {
  course_id: number
  course_code: string
  title: string
  dept_name: string
  semester: number
  academic_year: string
  total_students: number
  avg_marks: number // New - For CourseCard progress bar
}

export default function Home() {
  // Teacher details - For Navbar - Object, not array
  const [teacherDetails, setTeacherDetails] = useState<TeacherDetails | null>(null)

  // List of academic years - For Dropdown options - Array
  const [academicYearsList, setAcademicYearsList] = useState<string[]>([])

  // Selected academic year - Default is 2025-2026
  const [academicYear, setAcademicYear] = useState<string>("2025-2026")

  // List of courses - For Cards - Array
  const [teacherCourses, setTeacherCourses] = useState<TeacherCourse[]>([])

  // Effect 1 - Load teacher details only once
  // Dependency is empty [] - Runs only one time when page opens
  useEffect(() => {
    const loadTeacherDetails = async () => {
      // Backend gets teacher_id from cookie, no need to send it
      const response = await getTeacherDetails()
      setTeacherDetails(response)
    }
    loadTeacherDetails()
  }, [])

  // Effect 2 - Load academic years list only once
  // Dependency is empty [] - Runs only one time when page opens
  useEffect(() => {
    const loadAcademicYears = async () => {
      // Backend gets teacher_id from cookie and checks TEACHES table
      const response = await getTeacherAcademicYears()
      setAcademicYearsList(response)

      // If backend returns list, set first year as selected
      // Example: ["2025-2026", "2024-2025"] -> Select 2025-2026
      if (response && response.length > 0) {
        setAcademicYear(response[0])
      }
    }
    loadAcademicYears()
  }, [])

  // Effect 3 - Load courses when academic year changes
  // Dependency is [academicYear] - Runs on page open + when academicYear changes
  useEffect(() => {
    const loadCourses = async () => {
      // Only academic_year is sent, teacher_id comes from cookie
      const response = await getTeacherCourses(academicYear)
      setTeacherCourses(response)
    }
    loadCourses()
  }, [academicYear])

  // When teacher clicks a course card, go to course detail page
  // Course ID comes from card click, not from cookie
  function handleOpenCourse(courseId: number) {
    window.location.href = `/Teacher/Course/${courseId}`
  }

  return (
    <div className="w-full min-h-screen bg-indigo-100 flex flex-col">
      {/* Navbar - Show only when teacher details are loaded */}
      {teacherDetails && (
        <TeacherNavbar
          teacherName={teacherDetails.name}
          departmentName={teacherDetails.department}
        />
      )}

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Header + Academic Year Dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              My Courses - {academicYear}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Overview of your assigned courses
            </p>
          </div>

          {/* Dropdown options come from backend - Not hardcoded */}
          <div className="w-full sm:w-56">
            <Dropdown
              label="Academic Year"
              name="academic_year"
              value={academicYear}
              options={academicYearsList}
              onChange={setAcademicYear}
            />
          </div>
        </div>

        {/* No courses message */}
        {teacherCourses.length === 0 && (
          <p className="text-sm text-slate-500 text-center py-10">
            No courses found for this academic year.
          </p>
        )}

        {/* Course Cards - Now using CourseCard component */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {teacherCourses.map((course) => (
            <CourseCard
              key={`${course.course_id}-${course.dept_name}`}
              course_id={course.course_id}
              course_code={course.course_code}
              title={course.title}
              dept_name={course.dept_name}
              semester={course.semester}
              total_students={course.total_students}
              avg_marks={course.avg_marks}
              onClick={() => handleOpenCourse(course.course_id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}