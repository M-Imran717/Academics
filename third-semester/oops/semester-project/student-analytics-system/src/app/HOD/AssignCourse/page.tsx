// app/HOD/Assign/page.tsx
// HOD Assign Course - HOD teacher ko course assign karega
// TEACHES table me entry jayegi - teacher_id + course_id + academic_year

"use client"

import { useState, useEffect } from "react"
import HodNavbar from "@/Components/HodNavBar"
import Dropdown from "@/Components/DropDown"
import PrimaryButton from "@/Components/PrimaryButton"
import { getHODDetails, getAllTeachers, getAllCourses, assignCourse, getAssignedCourses } from "@/lib/api"

type HODDetails = {
  hodName: string
  departmentName: string
}

type Teacher = {
  teacher_id: number
  name: string
  email: string
}

type Course = {
  course_id: number
  course_code: string
  title: string
}

type Assigned = {
  teacher_id: number
  teacher_name: string
  course_id: number
  course_code: string
  course_title: string
  academic_year: string
}

export default function AssignPage() {
  // HOD details - For Navbar
  const [hodDetails, setHODDetails] = useState<HODDetails | null>(null)

  // Dropdown data
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [courses, setCourses] = useState<Course[]>([])

  // Selected values - Dropdown se aayenge
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>("")
  const [selectedCourseId, setSelectedCourseId] = useState<string>("")
  const [selectedYear, setSelectedYear] = useState<string>("2025-2026")

  // Already assigned list - Neeche table me dikhega
  const [assignedList, setAssignedList] = useState<Assigned[]>([])

  // Step 1 - HOD details - Only once
  useEffect(() => {
    const loadHODDetails = async () => {
      const response = await getHODDetails()
      setHODDetails(response)
    }
    loadHODDetails()
  }, [])

  // Step 2 - Teachers list - For Teacher Dropdown
  useEffect(() => {
    const loadTeachers = async () => {
      const response = await getAllTeachers()
      setTeachers(response)
    }
    loadTeachers()
  }, [])

  // Step 3 - Courses list - For Course Dropdown
  useEffect(() => {
    const loadCourses = async () => {
      const response = await getAllCourses()
      setCourses(response)
    }
    loadCourses()
  }, [])

  // Step 4 - Already assigned list - Only once
  useEffect(() => {
    const loadAssigned = async () => {
      const response = await getAssignedCourses()
      setAssignedList(response)
    }
    loadAssigned()
  }, [])

  // When HOD clicks Assign button
  async function handleAssign() {
    if (!selectedTeacherId || !selectedCourseId) {
      alert("Please select Teacher and Course")
      return
    }

    const response = await assignCourse(
      Number(selectedTeacherId),
      Number(selectedCourseId),
      selectedYear
    )

    if (response.success) {
      // List refresh karo - Taake naya assign neeche dikhe
      const updated = await getAssignedCourses()
      setAssignedList(updated)
      // Dropdown reset karo
      setSelectedTeacherId("")
      setSelectedCourseId("")
    }
  }

  // Back button
  function handleBack() {
    window.location.href = "/HOD/Home"
  }

  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col">
      {hodDetails && (
        <HodNavbar
          hodName={hodDetails.hodName}
          departmentName={hodDetails.departmentName}
        />
      )}

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-blue-800">Assign Course to Teacher</h1>
          <button
            onClick={handleBack}
            className="bg-white border border-slate-300 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold hover:bg-slate-100"
          >
            ← Back
          </button>
        </div>

        {/* Assign Form - 3 Dropdown + Button */}
        <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-4">
          <Dropdown
            label="Select Teacher"
            name="teacher_id"
            value={selectedTeacherId}
            options={teachers.map((t) => `${t.teacher_id} - ${t.name}`)}
            onChange={(val) => setSelectedTeacherId(val.split(" - ")[0])}
          />

          <Dropdown
            label="Select Course"
            name="course_id"
            value={selectedCourseId}
            options={courses.map((c) => `${c.course_id} - ${c.course_code} - ${c.title}`)}
            onChange={(val) => setSelectedCourseId(val.split(" - ")[0])}
          />

          <Dropdown
            label="Academic Year"
            name="academic_year"
            value={selectedYear}
            options={["2025-2026", "2024-2025", "2026-2027"]}
            onChange={setSelectedYear}
          />

          <PrimaryButton text="Assign Course" onClick={handleAssign} />
        </div>

        {/* Already Assigned List */}
        <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-3">
          <h2 className="font-bold text-lg">Assigned Courses - {assignedList.length}</h2>

          {assignedList.length === 0 && (
            <p className="text-sm text-slate-500">No course assigned yet.</p>
          )}

          {assignedList.map((item, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <p className="font-medium">{item.teacher_name} - {item.course_code} - {item.course_title}</p>
                <p className="text-xs text-slate-500">Teacher ID: {item.teacher_id} • Course ID: {item.course_id} • Year: {item.academic_year}</p>
              </div>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full w-fit">
                ASSIGNED
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}