import type { ClickableCardProps } from "@/DataTypes/ClickableCardProps"

export default function ClickableCard({ title, subtitle, detail, onClick }: ClickableCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white p-4 rounded-lg shadow text-left hover:shadow-lg hover:border-blue-600 border border-transparent"
    >
      <p className="text-lg font-bold truncate">{title}</p>
      <p className="text-sm text-gray-500 truncate">{subtitle}</p>
      <p className="text-sm mt-2 truncate">{detail}</p>
    </button>
  )
}