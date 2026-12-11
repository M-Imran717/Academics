import type { CourseNavbarProps } from "@/DataTypes/CourseNavbarProps"

export default function CourseNavbar({
  courseCode,
  courseTitle,
  departmentName,
  semester,
}: CourseNavbarProps) {
  return (
    <div className="w-full bg-blue-600 text-white px-4 py-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col">
        <h1 className="text-lg sm:text-xl font-bold truncate">
          {courseCode} - {courseTitle}
        </h1>
        <p className="text-sm opacity-80 truncate">
          {departmentName} | Semester {semester}
        </p>
      </div>
      <span className="hidden sm:block text-sm bg-white text-blue-600 px-3 py-1 rounded-lg shrink-0">
        Course Detail
      </span>
    </div>
  )
}