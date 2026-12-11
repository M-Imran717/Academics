export type DropdownProps = {
  label: string
  value: string
  name?: string
  options: string[]
  onChange: (value: string) => void
}