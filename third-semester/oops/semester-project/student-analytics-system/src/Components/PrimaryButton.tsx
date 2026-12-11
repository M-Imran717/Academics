import type { PrimaryButtonProps } from "@/DataTypes/PrimaryButtonProps"

export default function PrimaryButton({ text, type = "button", onClick }: PrimaryButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full sm:w-auto bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
    >
      {text}
    </button>
  )
}