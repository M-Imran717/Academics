"use client";
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <nav className="flex justify-between items-center p-4 bg-white shadow-md">

            {/* Left - Logo + Naam */}
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-[url('/kust_logo.jpg')] bg-cover bg-center"></div>
                <h1 className="font-bold text-lg">CCMS - Campus Complaint Management System</h1>
            </div>

            {/* Middle - Links */}
            <div className="flex gap-6">
                <a className="hover:bg-green-500/50  transition duration-500" href="/">Home</a>
                <a className="hover:bg-green-500/50  transition duration-500" href="/Account/signup">About</a>
                <a className="hover:bg-green-500/50  transition duration-500" href="/Account/signup">Contact</a>
            </div>

            {/* Right - Join Us + Dropdown */}
            <div className="relative">
                <button
                    onClick={() => { setOpen(!open) }}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Join Us
                </button>

                {open && (
                    <div className="absolute right-0 mt-2 bg-white shadow-lg rounded w-32 border">
                        <a href="/Account/signup" className="block px-4 py-2 hover:bg-gray-100">Sign Up</a>
                        <a href="/Account/login" className="block px-4 py-2 hover:bg-gray-100">Login</a>
                    </div>
                )}
            </div>

        </nav>
    )
}