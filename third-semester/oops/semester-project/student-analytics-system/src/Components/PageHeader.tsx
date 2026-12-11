import Link from "next/link"
import type { PageHeaderProps } from "@/DataTypes/PageHeaderProps"

export default function PageHeader({ title, backUrl }: PageHeaderProps) {
  return (
    <div className="flex items-center gap-3 w-full mb-4">
      <Link
        href={backUrl}
        className="shrink-0 bg-white border rounded-lg px-3 py-2 text-sm hover:bg-gray-100"
      >
        ← Back
      </Link>
      <h1 className="text-xl sm:text-2xl font-bold truncate">{title}</h1>
    </div>
  )
}