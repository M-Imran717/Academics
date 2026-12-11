import { InputFieldProps } from "@/DataTypes/InputFieldProps"
export default function InputField({
  label,
  value,
  onChange,
  name,
  type = "text",
  placeholder = "",
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-sm font-medium">{label}</label>
      <input
        type={type}
        value={value}
        required
        name = {name}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded-lg px-3 py-2 outline-none focus:border-blue-600"
      />
    </div>
  )
}