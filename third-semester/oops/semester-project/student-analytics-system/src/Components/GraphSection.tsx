import type { GraphSectionProps } from "@/DataTypes/GraphSectionProps"

export default function GraphSection({ options, selected, onSelect, imageUrl }: GraphSectionProps) {
  return (
    <div className="w-full bg-white rounded-lg shadow p-4 flex flex-col gap-4">
      {/* Upar — Options — Buttons */}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className={
              opt === selected
                ? "bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
                : "bg-gray-100 px-4 py-2 rounded-lg text-sm hover:bg-gray-200"
            }
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Neeche — Bada Graph Box */}
      <div className="w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden">
        <img src={imageUrl} alt={selected} className="w-full h-auto max-h-[500px] object-contain" />
      </div>
    </div>)}