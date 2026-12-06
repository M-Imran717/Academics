
'use client';
import { useEffect, useState } from "react";
import AdminNavbar from "@/app/Components/Admin/Navbar";
import { GetTotalEmployee } from "../Admin";

export default function Employees() {
    const [employees, setemployees] = useState<any[]>([]);

    useEffect(() => {
        const load = async () => {
            const fetched = await GetTotalEmployee();
            setemployees(fetched);
        }
        load();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <AdminNavbar />

            <div className="p-6">
                <h1 className="text-3xl font-bold text-blue-900">All Employees</h1>
                <p className="text-gray-500 mt-1">Total Employees: {employees.length}</p>

                <div className="bg-white rounded-lg shadow mt-6 overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-blue-900 text-white">
                            <tr>
                                <th className="p-3">Employee ID</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Designation</th>
                                <th className="p-3">Department</th>
                                <th className="p-3">Address</th>
                                <th className="p-3">Contact</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.map((emp: any) => (
                                <tr key={emp.emp_Id} className="border-b hover:bg-gray-50">
                                    <td className="p-3 font-bold">{emp.emp_Id}</td>
                                    <td className="p-3">{emp.name}</td>
                                    <td className="p-3">{emp.email}</td>
                                    <td className="p-3">{emp.designation}</td>
                                    <td className="p-3">{emp.dept}</td>
                                    <td className="p-3">{emp.address}</td>
                                    <td className="p-3">{emp.contact_no}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}