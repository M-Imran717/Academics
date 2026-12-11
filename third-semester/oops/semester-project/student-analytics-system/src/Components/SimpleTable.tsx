import { SimpleTableProps } from "@/DataTypes/SimpleTableProps"

export default function SimpleTable({ headers, rows }: SimpleTableProps) {
  return (
    <div className="w-full overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full min-w- text-sm sm:text-base">
        <thead>
          <tr className="bg-gray-100">
            {headers.map((h) => (
              <th key={h} className="text-left px-4 py-2 font-medium whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-2 whitespace-nowrap">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}