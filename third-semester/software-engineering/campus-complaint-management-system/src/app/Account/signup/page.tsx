'use client'
import { useState } from "react"
import {SignUp} from "./signup"

export default function PageName() {
    const [role, setRole] = useState<string>('')
    return (
        // position: relative + min-h-screen + flex to center the whole card
        <div className="relative min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">

                <p className="text-center text-gray-500">fill the form below to create an account</p>
                

                {/* flex: buttons side by side with gap */}
                { role===""&&(<div className="flex gap-4 justify-center mt-4">
                    <h1 className="text-center text-2xl font-bold mt-2">Select Role</h1>
                    <button
                        onClick={() => { setRole("Student") }}
                        className="flex-1 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                    >
                        Student
                    </button>
                    <button
                        onClick={() => { setRole("Employee") }}
                        className="flex-1 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                    >
                        Employee
                    </button>
                </div>)}

                {role === "Student" && (
                    // grid: 2 columns on big screen, 1 column on mobile
                    <form action={SignUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                        <input className="border p-2 rounded-lg" type="text" name={'Id'} placeholder="Enter Your RegId" />
                        <input className="border p-2 rounded-lg" type="text" name={'name'} placeholder="Enter Your Name" />
                        <input className="border p-2 rounded-lg" type="text" name={'dept'} placeholder="Enter Your Department" />
                        <input className="border p-2 rounded-lg" type="text" name={'program'} placeholder="Enter Your Program" />
                        <input className="border p-2 rounded-lg" type="text" name={'semester'} placeholder="Enter Your Semester" />
                        <input className="border p-2 rounded-lg" type="text" name={'cgpa'} placeholder="Enter Your CGPA" />
                        <input className="border p-2 rounded-lg" type="text" name={'contact'} placeholder="Enter Your Contact No" />
                        <input className="border p-2 rounded-lg" type="text" name={'email'} placeholder="Enter Your Email" />
                        <input className="border p-2 rounded-lg" type="text" name={'password'} placeholder="Enter Your Password" />
                        {/* address full width */}
                        <input className="border p-2 rounded-lg" type="text" name={'address'} placeholder="Enter Your Address" />
                        <input className="border p-2 rounded-lg bg-gray-100" type="text" hidden name="role" readOnly value={role} />
                        <button className="bg-blue-600 text-white p-2 rounded-lg sm:col-span-2" type="submit">SignUp</button>
                    </form>
                )}

                {role === "Employee" && (
                    <form action={SignUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                        <input className="border p-2 rounded-lg" type="text" name={'Id'} placeholder="Enter Your RegId" />
                        <input className="border p-2 rounded-lg" type="text" name={'name'} placeholder="Enter Your Name" />
                        <input className="border p-2 rounded-lg" type="text" name={'dept'} placeholder="Enter Your Department" />
                        <input className="border p-2 rounded-lg" type="text" name={'contact'} placeholder="Enter Your Contact No" />
                        <input className="border p-2 rounded-lg" type="text" name={'email'} placeholder="Enter Your Email" />
                        <input className="border p-2 rounded-lg" type="text" name={'address'} placeholder="Enter Your Address" />
                        <input className="border p-2 rounded-lg" type="text" name={'designation'} placeholder="Enter Your Designation" />
                        <input className="border p-2 rounded-lg bg-gray-100" type="text" hidden name="role" readOnly value={role} />
                        <input className="border p-2 rounded-lg" type="text" name={'password'} placeholder="Enter Your Password" />
                        <button className="bg-green-600 text-white p-2 rounded-lg sm:col-span-2" type="submit">SignUp</button>
                    </form>
                )}

            </div>
        </div>
    )
}