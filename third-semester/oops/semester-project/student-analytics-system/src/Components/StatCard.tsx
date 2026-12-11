import type { StatCardProps } from "@/DataTypes/StatCardProps"

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow text-center w-full">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl md:text-3xl font-bold">{value}</p>
    </div>
  )
}