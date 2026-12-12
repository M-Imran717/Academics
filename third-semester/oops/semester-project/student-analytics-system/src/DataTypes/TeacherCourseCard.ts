export type TeacherCourse = {
  course_id: number
  course_code: string
  title: string
  dept_name: string
  semester: number
  academic_year: string
  total_students: number
  avg_marks: number // New - For CourseCard progress bar
}
