export type CourseCardProps = {
  course_id: number
  course_code: string
  title: string
  dept_name: string
  semester: number
  total_students: number
  avg_marks: number
  onClick: () => void
}