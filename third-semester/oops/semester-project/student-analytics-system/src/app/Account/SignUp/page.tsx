// app/Account/SignUp/page.tsx
"use client"

import { useState, useEffect } from "react"
import PrimaryButton from "@/Components/PrimaryButton"
import InputField from "@/Components/InputField"
import Dropdown from "@/Components/DropDown"
import PageHeader from "@/Components/PageHeader"
import { signup, getDepartments } from "@/lib/api"

export default function SignupPage() {
  const [role, setRole] = useState("")
  const [showRoleDropdown, setShowRoleDropdown] = useState(true)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [contact, setContact] = useState("")
  const [department, setDepartment] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [departmentOptions, setDepartmentOptions] = useState<string[]>([])

  useEffect(() => {
    async function loadDepartments() {
      const result = await getDepartments()
      const names = result.map((d: any) => d.name)
      setDepartmentOptions(names)
    }
    loadDepartments()
  }, [])

  function handleRoleSelect(newRole: string) {
    setRole(newRole)
    setShowRoleDropdown(false)
  }

  function handleChangeRole() {
    setShowRoleDropdown(true)
  }

  async function handleSignup(formData: FormData) {
    const nameValue = formData.get("name") as string
    const emailValue = formData.get("email") as string
    const contactValue = formData.get("contact") as string
    const departmentValue = formData.get("department") as string
    const passwordValue = formData.get("password") as string
    const result = await signup({
      name: nameValue,
      email: emailValue,
      contact: contactValue,
      department: departmentValue,
      password: passwordValue,
      role: role,
    })
    if (result.success) {
      window.location.href = "/"
    } else {
      setError(result.message || "Signup failed. Try again.")
    }
  }

  return (
    <div className="w-full min-h-screen bg-indigo-100 flex flex-col items-center justify-center p-4">
      <form
        action={handleSignup}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl shadow-indigo-300 border-t-4 border-indigo-600 p-4 sm:p-6 flex flex-col gap-4"
      >
        <PageHeader title="Create Account" backUrl="/" />

        {showRoleDropdown ? (
          <Dropdown
            label="Select Role"
            name="role"
            value={role}
            options={["FACULTY", "HOD"]}
            onChange={handleRoleSelect}
          />
        ) : (
          <div className="w-full flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-lg px-3 py-2">
            <p className="text-sm">
              Role: <span className="font-bold text-indigo-700">{role}</span>
            </p>
            <button type="button" onClick={handleChangeRole} className="text-sm text-indigo-600 font-medium">
              Change
            </button>
          </div>
        )}

        {!showRoleDropdown && (
          <>
            <InputField label="Full Name" name="name" value={name} onChange={setName} type="text" placeholder="Enter your full name" />
            <InputField label="Email" name="email" value={email} onChange={setEmail} type="text" placeholder="Enter your email" />
            <InputField label="Contact" name="contact" value={contact} onChange={setContact} type="text" placeholder="Enter contact number" />
            <Dropdown label="Department" name="department" value={department} options={departmentOptions} onChange={setDepartment} />
            <InputField label="Password" name="password" value={password} onChange={setPassword} type="text" placeholder="Enter password" />

            {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>}

            {/* Button — Tumhara wala hi hai — Isko wrapper me rakha hai taake center me aaye — Button ka code nahi badla */}
            <div className="w-full flex justify-center">
              <PrimaryButton text="Create Account" type="submit" onClick={() => {}} />
            </div>
          </>
        )}

        {showRoleDropdown && (
          <p className="text-xs text-slate-500 text-center">
            Please select your role first — Teacher or HOD.
          </p>
        )}
      </form>
    </div>
  )
}