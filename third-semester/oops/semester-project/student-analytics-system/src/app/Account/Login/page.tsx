"use client"

import { useState } from "react"
import PrimaryButton from "@/Components/PrimaryButton"
import InputField from "@/Components/InputField"
import PageHeader from "@/Components/PageHeader"
import { login } from "@/lib/api"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  async function handleLogin(formData: FormData) {
    const emailValue = formData.get("email") as string
    const passwordValue = formData.get("password") as string

    const result = await login({
      email: emailValue,
      password: passwordValue,
    })

    if (result.success) {
      // user will go to page according to role
      if (result.role === "HOD") {
        window.location.href = "/HOD/Home"
      } else {
        window.location.href = "/Teacher/Home"
      }
    } else {
      setError(result.message || "Login failed. Try again.")
    }
  }

  return (
    <div className="w-full min-h-screen bg-indigo-100 flex flex-col items-center justify-center p-4">
      <form
        action={handleLogin}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl shadow-indigo-300 border-t-4 border-indigo-600 p-4 sm:p-6 flex flex-col gap-4"
      >
        <PageHeader title="Login" backUrl="/" />

        <InputField
          label="Email"
          name="email"
          value={email}
          onChange={setEmail}
          type="text"
          placeholder="Enter your email"
        />

        <InputField
          label="Password"
          name="password"
          value={password}
          onChange={setPassword}
          type="text"
          placeholder="Enter your password"
        />

        {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>}

        {/* Button — Wahi tumhara wala — Center me */}
        <div className="w-full flex justify-center">
          <PrimaryButton text="Login" type="submit" onClick={() => {}} />
        </div>

        <p className="text-xs text-slate-500 text-center">
          Don&apos;t have an account?{" "}
          <button
            type="button"
            onClick={() => { window.location.href = "/Account/SignUp" }}
            className="text-indigo-600 font-medium"
          >
            Create Account
          </button>
        </p>
      </form>
    </div>
  )
}