// src/app/Admin/AllComplaints/page.tsx

'use client';
import { useEffect, useState } from "react";
import AdminNavbar from "@/app/Components/Admin/Navbar";
import { GetTotalComplaints } from "../../Admin";
import { ChangeStatus } from "../../Employees/getemployee";
import { ComplaintType } from "@/app/DataTypes/complainttype";

export default function AllComplaints() {
    const [all, setall] = useState<ComplaintType[]>([]);
   //here we defined the role function out of the useEffect because once the 
   // status got changed we want to show the updated status
   // if we define the load function inside the useEffect then we cann't call
   //the load function outside the use effect function 
    const load = async () => {
        const fetched = await GetTotalComplaints();
        setall(fetched);
    }

    useEffect(() => {
        load();
    }, []);

    // when the status change again call the load function to show the updated status
    const handleStatusChange = async (comp_Id: string, newStatus: string) => {
        await ChangeStatus(comp_Id, newStatus);
        load(); //call load to show updated data 
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <AdminNavbar />

            <div className="p-6">
                <h1 className="text-3xl font-bold text-blue-900">All Complaints</h1>
                <p className="text-gray-500 mt-1">Total Complaints: {all.length}</p>

                <div className="bg-white rounded-lg shadow mt-6 overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-blue-900 text-white">
                            <tr>
                                <th className="p-3">ID</th>
                                <th className="p-3">Title</th>
                                <th className="p-3">Complainer ID</th>
                                <th className="p-3">Type</th>
                                <th className="p-3">Category</th>
                                <th className="p-3">Date</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Change Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {all.map((c) => (
                                <tr key={c.comp_Id} className="border-b hover:bg-gray-50">
                                    <td className="p-3 font-bold">{c.comp_Id}</td>
                                    <td className="p-3">{c.title}</td>
                                    <td className="p-3">{c.complainerId}</td>
                                    <td className="p-3">{c.complainerType}</td>
                                    <td className="p-3">{c.category}</td>
                                    <td className="p-3">{c.submittedDate}</td>
                                    <td className="p-3">
                                        <span className={
                                            c.status === "Pending" ? "bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm font-bold" :
                                                c.status === "Solved" ? "bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-bold" :
                                                    "bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-bold"
                                        }>
                                            {c.status}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <select
                                            value={c.status}
                                            onChange={(e) => handleStatusChange(c.comp_Id, e.target.value)}
                                            className="border border-gray-300 rounded px-2 py-1 bg-white cursor-pointer"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Solved">Solved</option>
                                            <option value="Rejected">Rejected</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}