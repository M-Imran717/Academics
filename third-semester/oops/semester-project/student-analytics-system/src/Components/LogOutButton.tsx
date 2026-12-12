
"use client"

import { logout } from "@/lib/api"

export default function LogoutButton() {
  async function handleLogout() {
    const result = await logout()
    if (result.success) {
      window.location.href = "/"
    }
  }

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 text-sm rounded-lg bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
    >
      Logout
    </button>
  )
}