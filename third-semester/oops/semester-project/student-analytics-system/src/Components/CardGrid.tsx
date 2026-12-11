import type { CardGridProps } from "@/DataTypes/CardGridProps"

export default function CardGrid({ children }: CardGridProps) {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {children}
    </div>
  )
}