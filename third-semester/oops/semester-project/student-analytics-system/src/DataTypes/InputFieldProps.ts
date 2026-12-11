export type InputFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  type?: "text" | "number" | "date"
  placeholder?: string
}