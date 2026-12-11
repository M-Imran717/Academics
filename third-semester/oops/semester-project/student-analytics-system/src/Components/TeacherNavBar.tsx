import type { TeacherNavbarProps } from "@/DataTypes/TeacherNavBarProps"

export default function TeacherNavbar({ teacherName, departmentName }: TeacherNavbarProps) {
  return (
    <div className="w-full bg-blue-600 text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0">
      <h1 className="text-lg sm:text-xl font-bold truncate">Smart Student Analytics</h1>
      <div className="flex flex-row gap-2 text-sm sm:text-base">
        <span className="truncate">{teacherName}</span>
        <span className="hidden sm:inline">|</span>
        <span className="truncate">{departmentName}</span>
      </div>
    </div>
  )
}