'use client';
import { useEffect, useState } from "react";
import AdminNavbar from "@/app/Components/Admin/Navbar";
import { GetTotalStudent } from "./student";

export default function Employees() {
    const [students, setstudents] = useState<any[]>([]);

    useEffect(() => {
        const load = async () => {
            const fetched = await GetTotalStudent();
            setstudents(fetched);
        }
        load();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <AdminNavbar />

            <div className="p-6">
                <h1 className="text-3xl font-bold text-blue-900">All Students</h1>
                <p className="text-gray-500 mt-1">Total Students: {students.length}</p>

                <div className="bg-white rounded-lg shadow mt-6 overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-blue-900 text-white">
                            <tr>
                                <th className="p-3">Student ID</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Department</th>
                                <th className="p-3">Program</th>
                                <th className="p-3">Semester</th>
                                <th className="p-3">CGPA</th>
                                <th className="p-3">Address</th>
                                <th className="p-3">Contact</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((std: any) => (
                                <tr key={std.std_Id} className="border-b hover:bg-gray-50">
                                    <td className="p-3 font-bold">{std.std_Id}</td>
                                    <td className="p-3">{std.name}</td>
                                    <td className="p-3">{std.email}</td>
                                    <td className="p-3">{std.dept}</td>
                                    <td className="p-3">{std.program}</td>
                                    <td className="p-3">{std.semester}</td>
                                    <td className="p-3">{std.cgpa}</td>
                                    <td className="p-3">{std.address}</td>
                                    <td className="p-3">{std.contact_no}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}