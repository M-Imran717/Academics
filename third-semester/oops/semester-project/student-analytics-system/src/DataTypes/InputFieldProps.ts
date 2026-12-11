export type InputFieldProps = {
  label: string
  value: string
  name : string
  onChange: (value: string) => void
  type?: "text" | "number" | "date"
  placeholder?: string
}