
// Backend ka base URL — Python backend — FastAPI
const BASE_URL = "http://localhost:8000"

// Signup — TEACHER + ACCOUNTS dono banayega
export async function signup(data: {
  name: string
  email: string
  contact: string
  department: string
  password: string
  role: string
}) {
  // Backend ko data bhejo — POST request
  const res = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
    credentials:"include"
  })

  // Backend ka jawab — { success: true } ya { success: false, message: "Email already exists" }
  const result = await res.json()
  return result
}

// Departments — DEPARTMENT table se — Signup page ke Dropdown ke liye
export async function getDepartments() {
  const res = await fetch(`${BASE_URL}/departments`)
  const result = await res.json()
  return result
}

// Login — send Email + Password  — Backend will reply as  — success|pending
export async function login(data: { email: string; password: string }) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials:"include"
  })
  const result = await res.json()
  return result
}

// Logout — Backend ko bolo — Cookie khatam karo
export async function logout() {
  const res = await fetch(`${BASE_URL}/logout`, {
    method: "POST",
    credentials:"include"
  })
  const result = await res.json()
  return result
}

// function to get teacher details 
export async function getTeacherDetails(){
  const res = await fetch(`${BASE_URL}/getTeacherDetails/`,{
    credentials:"include"
  })
  const result = await res.json()
  return result
}

// function to get course details 
export async function getCourseDetails(course_id:string) {
  const res = await fetch(`${BASE_URL}/getCourseDetails/${course_id}`,{
    credentials:"include"
  })
  const result = await res.json()
  return result

}

// function to get teacherCourses
export async function getTeacherCourses(academic_year:string) {
  const res = await fetch(`${BASE_URL}/getTeacherCourses/?academic_year=${academic_year}`,{
    credentials:"include"
  })
  const result = await res.json()
  return result
}

// function to get the academic years of the teacher 

export async function getTeacherAcademicYears(){
  const res = await fetch(`${BASE_URL}/getTeacherAcademicYears`,{
    credentials:"include"
  });
  const results = await res.json();
  return results
}


// Function to add assessment - Only user fields + course_id + academic_year
export async function addAssessment(data: {
  course_id: number
  type: string
  total_marks: number
  weightage: number
  date: string
  academic_year: string
}) {
  const res = await fetch(`${BASE_URL}/addAssessment/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  })
  const result = await res.json()
  return result
}


// Get assessments for one course - For Dropdown
export async function getAssessmentsByCourse(course_id: string) {
  const res = await fetch(`${BASE_URL}/getAssessmentsByCourse/${course_id}`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}

// Get enrolled students for one course - For Table
export async function getEnrolledStudents(course_id: string) {
  const res = await fetch(`${BASE_URL}/getEnrolledStudents/${course_id}`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}

// Upload marks - List of { reg_id, assessment_id, obtained_marks }
export async function uploadMarks(marks: { reg_id: string; assessment_id: number; obtained_marks: number }[]) {
  const res = await fetch(`${BASE_URL}/uploadMarks/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(marks),
  })
  const result = await res.json()
  return result
}

// Get overall progress for one course
export async function getOverallProgress(course_id: string) {
  const res = await fetch(`${BASE_URL}/getOverallProgress/${course_id}`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}



// Get at-risk students for one course - Below 40%
export async function getAtRiskStudents(course_id: string) {
  const res = await fetch(`${BASE_URL}/getAtRiskStudents/${course_id}`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}

// HOD - Get HOD details - Cookie se HOD ID - For Navbar
export async function getHODDetails() {
  const res = await fetch(`${BASE_URL}/getHODDetails/`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}

// HOD - Get department stats - For top 4 StatCards
// Returns: { total_students: 1200, avg_percentage: 68, passing_percentage: 84, fail_percentage: 16 }
export async function getHODDepartmentStats() {
  const res = await fetch(`${BASE_URL}/getHODDepartmentStats/`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}

// HOD - Get semester-wise performance - For 8 semester cards
// Returns: [ { semester: 1, total_students: 152, avg_marks: 65 }, ... ]
export async function getSemesterWisePerformance() {
  const res = await fetch(`${BASE_URL}/getSemesterWisePerformance/`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}

// HOD - Get semester stats - For 4 StatCards - Only one semester
// Example: Semester 3 -> { total_students: 158, avg_percentage: 70, passing_percentage: 86, fail_percentage: 14 }
export async function getHODSemesterStats(semester: number) {
  const res = await fetch(`${BASE_URL}/getHODSemesterStats/?semester=${semester}`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}

// HOD - Get semester graph - For GraphSection
// selectedGraph = "Subject Wise Average" OR "Assessment Wise Average"
export async function getHODSemesterGraph(semester: number, graphType: string) {
  const res = await fetch(`${BASE_URL}/getHODSemesterGraph/?semester=${semester}&graphType=${graphType}`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}

// HOD - Get pending teachers - Status = PENDING wale
export async function getPendingTeachers() {
  const res = await fetch(`${BASE_URL}/getPendingTeachers/`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}

// HOD - Get pending count - Sirf number - HOD Home ke yellow banner ke liye
// Returns: { pending_count: 3 }
export async function getPendingCount() {
  const res = await fetch(`${BASE_URL}/getPendingCount/`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}

// HOD - Update teacher status - ACTIVE ya REJECTED
export async function updateTeacherStatus(teacher_id: number, status: string) {
  const res = await fetch(`${BASE_URL}/updateTeacherStatus/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ teacher_id, status }),
  })
  const result = await res.json()
  return result
}



// HOD - Get all teachers - For Teacher Dropdown
export async function getAllTeachers() {
  const res = await fetch(`${BASE_URL}/getAllTeachers/`, { credentials: "include" })
  const result = await res.json()
  return result
}

// HOD - Get all courses - For Course Dropdown
export async function getAllCourses() {
  const res = await fetch(`${BASE_URL}/getAllCourses/`, { credentials: "include" })
  const result = await res.json()
  return result
}

// HOD - Assign course - TEACHES table me entry
export async function assignCourse(teacher_id: number, course_id: number, academic_year: string) {
  const res = await fetch(`${BASE_URL}/assignCourse/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ teacher_id, course_id, academic_year }),
  })
  const result = await res.json()
  return result
}

// HOD - Get assigned courses - Neeche list ke liye
export async function getAssignedCourses() {
  const res = await fetch(`${BASE_URL}/getAssignedCourses/`, { credentials: "include" })
  const result = await res.json()
  return result
}

export async function getStudentProgress(course_id: string, reg_id: string) {
  const res = await fetch(`${BASE_URL}/getStudentProgress/${course_id}/${reg_id}`, {
    credentials: "include",
  })
  const result = await res.json()
  return result
}
