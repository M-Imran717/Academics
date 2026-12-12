import { CourseCardProps } from "@/DataTypes/CourseCardProps"

export default function CourseCard({
  course_id,
  course_code,
  title,
  dept_name,
  semester,
  total_students,
  avg_marks,
  onClick,
}: CourseCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all w-full"
    >
      {/* Top Gradient Banner - Icon + Semester Badge */}
      <div className="bg-gradient-to-r from-indigo-700 to-violet-500 px-5 py-4 flex items-center justify-between">
        <span className="text-3xl">📚</span>
        <span className="bg-white text-indigo-700 text-xs font-bold px-3 py-1 rounded-full">
          SEM {semester}
        </span>
      </div>

      {/* Title + Code + Pills + Progress + Button */}
      <div className="p-5 flex flex-col gap-4">
        {/* Title */}
        <div>
          <h2 className="font-bold text-xl text-slate-900 leading-tight">
            {title}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {course_code} • {dept_name}
          </p>
        </div>

        {/* 3 Pills */}
        <div className="flex flex-wrap gap-2">
          <span className="bg-indigo-50 text-slate-800 text-xs font-semibold px-3 py-2 rounded-xl">
            🏷️ ID {course_id}
          </span>
          <span className="bg-indigo-50 text-slate-800 text-xs font-semibold px-3 py-2 rounded-xl">
            👥 Students {total_students}
          </span>
          <span className="bg-indigo-50 text-slate-800 text-xs font-semibold px-3 py-2 rounded-xl">
            📈 Avg {avg_marks}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs text-slate-600">
            <span>Class Average</span>
            <span className="font-bold">{avg_marks}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-700 to-violet-500 rounded-full"
              style={{ width: `${avg_marks}%` }}
            ></div>
          </div>
        </div>

        {/* Button */}
        <button className="w-full bg-gradient-to-r from-indigo-700 to-violet-500 text-white py-3 rounded-xl text-sm font-semibold hover:opacity-90">
          Open Course →
        </button>
      </div>
    </div>
  )
}