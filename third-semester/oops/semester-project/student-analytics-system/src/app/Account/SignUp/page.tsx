// app/Account/SignUp/page.tsx
"use client"

import { useState } from "react"
import PrimaryButton from "@/components/PrimaryButton"
import InputField from "@/components/InputField"
import Dropdown from "@/components/Dropdown"
import PageHeader from "@/components/PageHeader"
import { signup } from "@/lib/api"

export default function SignupPage() {
  // Role — Shuru me khaali hai — User ne abhi select nahi kiya
  const [role, setRole] = useState("")
  const [showDropdown, setShowDropdown] = useState(true)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  // Jab user dropdown se role select karega
  function handleRoleSelect(newRole: string) {
    setRole(newRole)
    setShowDropdown(false) // Dropdown hata do
  }

  // Change button — Dropdown wapas lao
  function handleChangeRole() {
    setShowDropdown(true)
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    const result = await signup(name, email, password, role)
    if (result.success) {
      window.location.href = "/Account/Login"
    } else {
      setError(result.message || "Signup failed. Try again.")
    }
  }

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col items-center p-4">
      <form
        onSubmit={handleSignup}
        className="w-full max-w-md bg-white rounded-lg shadow p-4 sm:p-6 flex flex-col gap-4"
      >
        <PageHeader title="Create Account" backUrl="/Account" />

        {/* Step 1 — Role Select — Dropdown tabhi dikhega jab showDropdown true hai */}
        {showDropdown ? (
          <Dropdown
            label="Select Role"
            value={role}
            options={["FACULTY", "HOD"]}
            onChange={handleRoleSelect}
          />
        ) : (
          // Step 2 — Role select ho gaya — Dropdown hat gaya — Badge dikhega
          <div className="w-full flex items-center justify-between bg-blue-50 rounded-lg px-3 py-2">
            <p className="text-sm">
              Role: <span className="font-bold">{role}</span>
            </p>
            <button
              type="button"
              onClick={handleChangeRole}
              className="text-sm text-blue-600"
            >
              Change
            </button>
          </div>
        )}

        {/* Step 3 — Baaki form tabhi dikhega jab role select ho gaya */}
        {!showDropdown && (
          <>
            <InputField
              label="Full Name"
              value={name}
              onChange={setName}
              type="text"
              placeholder="Enter your full name"
            />
            <InputField
              label="Email"
              value={email}
              onChange={setEmail}
              type="text"
              placeholder="Enter your email"
            />
            <InputField
              label="Password"
              value={password}
              onChange={setPassword}
              type="text"
              placeholder="Enter password"
            />

            {error && <p className="text-sm text-red-600">{error}</p>}

            <PrimaryButton text="Create Account" type="submit" onClick={() => {}} />
          </>
        )}

        {/* Agar role select nahi hua, to hint dikhao */}
        {showDropdown && (
          <p className="text-xs text-gray-400 text-center">
            Please select your role first — Teacher or HOD.
          </p>
        )}
      </form>
    </div>
  )
}