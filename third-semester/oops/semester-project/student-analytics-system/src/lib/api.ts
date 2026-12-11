// lib/api.ts
export async function getDepartments() {
  const res = await fetch("http://localhost:8000/departments")
  return res.json()
}