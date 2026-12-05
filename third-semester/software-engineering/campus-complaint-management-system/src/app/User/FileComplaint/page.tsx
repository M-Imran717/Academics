'use client'

import UserNavbar from "@/app/Components/User/navbar"
import { fileCompaint } from "./filecomplaint"

export default function FileComplaint() {

    return (
        <div className="min-h-screen bg-gray-100">
            <UserNavbar />

            <div className="flex justify-center p-4">
                <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-2xl">

                    <h1 className="text-2xl font-bold text-center text-blue-900">File New Complaint</h1>
                    <p className="text-center text-gray-500 mt-1">Enter Your Complaint Detials</p>

                    <form action={fileCompaint} className="flex flex-col gap-4 mt-6">

                        <input
                            required
                            type="text"
                            name="title"
                            placeholder="Enter Title"
                            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 transition"
                        />

                        <select
                           required
                            name="category"
                            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 transition bg-white"
                        >
                            <option value="">Select Category</option>
                            <option value="Academic">Academic</option>
                            <option value="Hostel">Hostel</option>
                            <option value="Transport">Transport</option>
                            <option value="WiFi / IT">WiFi / IT</option>
                            <option value="Other">Other</option>
                        </select>

                        <input
                            type="text"
                            name="location"
                            placeholder="Enter Location"
                            required

                            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 transition"
                        />

                        <input
                            type="text"
                            name="complainerId"
                            placeholder="Enter Your Id"
                            required
                            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 transition"
                        />

                        <select
                        required
                            name="complainerType"
                            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 transition bg-white"
                        >
                            <option value="Student">Student</option>
                            <option value="Employee">Employee</option>
                        </select>

                        <div>
                            <p className="text-gray-600 text-sm mb-1">Enter Date</p>
                            <input
                                type="date"
                                name="submissiondate"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 transition"
                            />
                        </div>

                        <textarea
                            name="description"
                            placeholder="Enter Short Discription"
                            required
                            rows={4}
                            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 transition"
                        />

                        <button
                            type="submit"
                            className="bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-800 transition duration-300"
                        >
                            Submit Complaint
                        </button>

                    </form>

                </div>
            </div>
        </div>
    )
}