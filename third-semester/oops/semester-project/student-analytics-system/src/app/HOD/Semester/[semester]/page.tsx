// app/HOD/Semester/[semester]/page.tsx
// HOD Semester View - Semester 3 - Overall Progress + Graph
// Navbar and StatCard and GraphSection are already made - We reuse them

"use client"

import { useState, useEffect } from "react"
import HodNavbar from "@/Components/HodNavBar"
import StatCard from "@/Components/StatCard"
import GraphSection from "@/Components/GraphSection"
import { getHODDetails, getHODSemesterStats, getHODSemesterGraph } from "@/lib/api"

// Type for HOD details - For Navbar
type HODDetails = {
  hodName: string
  departmentName: string
}

// Type for 4 cards - Only this semester
type SemesterStats = {
  total_students: number
  avg_percentage: number
  passing_percentage: number
  fail_percentage: number
}

// Type for graph - Backend se image URL aayegi
type SemesterGraph = {
  imageUrl: string
}

export default function HODSemesterPage() {
  // Semester from URL - Example: /HOD/Semester/3 -> semester = 3
  const [semester, setSemester] = useState<number>(0)

  // HOD details - For Navbar
  const [hodDetails, setHODDetails] = useState<HODDetails | null>(null)

  // Semester stats - For 4 StatCards
  const [semesterStats, setSemesterStats] = useState<SemesterStats | null>(null)

  // Graph type - Subject Wise or Assessment Wise - Default Subject Wise
  const [selectedGraph, setSelectedGraph] = useState<string>("Subject Wise Average")

  // Graph data - Backend se image URL
  const [graphData, setGraphData] = useState<SemesterGraph | null>(null)

  // Step 1 - Semester from URL - Only once
  useEffect(() => {
    // window.location.pathname = /HOD/Semester/3
    const parts = window.location.pathname.split("/")
    // parts = ["", "HOD", "Semester", "3"]
    const semesterFromUrl = Number(parts[3])
    setSemester(semesterFromUrl)
  }, [])

  // Step 2 - HOD details - For Navbar - Only once
  useEffect(() => {
    const loadHODDetails = async () => {
      const response = await getHODDetails()
      setHODDetails(response)
    }
    loadHODDetails()
  }, [])

  // Step 3 - Semester stats - When semester changes
  // Example: Semester 3 -> Total 158, Avg 70%, Pass 86%, Fail 14%
  useEffect(() => {
    if (semester === 0) return

    const loadSemesterStats = async () => {
      const response = await getHODSemesterStats(semester)
      setSemesterStats(response)
    }
    loadSemesterStats()
  }, [semester])

  // Step 4 - Graph - When semester OR selectedGraph changes
  // Subject Wise -> Maths | DSA | DBMS | OS | ML | SE
  // Assessment Wise -> Quiz | Assignment | Mid | Final
  useEffect(() => {
    if (semester === 0) return

    const loadGraph = async () => {
      const response = await getHODSemesterGraph(semester, selectedGraph)
      setGraphData(response)
    }
    loadGraph()
  }, [semester, selectedGraph])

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
        {/* Top Row - Semester Heading + Back Button - Like in image */}
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-blue-800">
            Semester {semester} - Overall Progress
          </h1>
          <button
            onClick={handleBack}
            className="bg-white border border-slate-300 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold hover:bg-slate-100"
          >
            ← Back
          </button>
        </div>

        {/* 4 StatCards - Already made component - Only this semester */}
        {semesterStats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Students" value={`${semesterStats.total_students}`} />
            <StatCard label="Average Percentage" value={`${semesterStats.avg_percentage}%`} />
            <StatCard label="Passing Percentage" value={`${semesterStats.passing_percentage}%`} />
            <StatCard label="Fail Percentage" value={`${semesterStats.fail_percentage}%`} />
          </div>
        )}

        {/* Graph Section - Already made component - Same as Teacher Overall Progress */}
        {graphData && (
          <GraphSection
            options={["Subject Wise Average", "Assessment Wise Average"]}
            selected={selectedGraph}
            onSelect={setSelectedGraph}
            imageUrl={graphData.imageUrl}
          />
        )}
      </div>
    </div>
  )
}