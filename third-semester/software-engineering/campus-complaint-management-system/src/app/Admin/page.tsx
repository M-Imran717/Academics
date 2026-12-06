// src/app/Admin/page.tsx
'use client';
import { useEffect, useState } from "react";
import AdminNavbar from "@/app/Components/Admin/Navbar";
import { GetTotalEmployee } from "./Admin";
import { SolvedComplaints } from "./Complaints/SolvedComplaints/solved";
import { GetTotalStudent } from "./Students/student";
import { GetAllEmpployeeComplaints } from "./Complaints/EmployeeComplaints/EmployeeComplaints";
import { GetAllStudentComplaints } from "./Complaints/StudentComplaints/students";
import { PendingCompliants } from "./Complaints/PendingComplaints/pending";
import {  GetTotalComplaints } from "./Admin";
import { RejectedCompliants } from "./Complaints/RejectedComplaints/rejected";

export default function AdminHome() {
    const [total, settotal] = useState(0);
    const [empCount, setempCount] = useState(0);
    const [stdCount, setstdCount] = useState(0);
    const [empTotal, setempTotal] = useState(0);
    const [stdTotal, setstdTotal] = useState(0);
    const [pending, setpending] = useState(0);
    const [solved, setsolved] = useState(0);
    const [rejected, setrejected] = useState(0);

    useEffect(() => {
        const load = async () => {
            settotal((await GetTotalComplaints()).length); 
            setstdCount((await GetAllStudentComplaints()).length)
            setempCount((await GetAllEmpployeeComplaints()).length)
            setpending((await PendingCompliants()).length);
            setsolved((await SolvedComplaints()).length);
            setrejected((await RejectedCompliants()).length);
            setstdTotal((await GetTotalStudent()).length);
            setempTotal((await GetTotalEmployee()).length);
        }
        load();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <AdminNavbar />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6">

                <a href="/Admin/Complaints/AllComplaints" className="bg-white p-6 rounded-lg shadow text-center hover:shadow-xl hover:bg-blue-50 transition cursor-pointer">
                    <h2 className="text-3xl font-bold text-blue-900">{total}</h2>
                    <p className="text-gray-500 mt-1">AllComplaints</p>
                    <p className="text-blue-600 text-sm mt-2 font-bold">View Table →</p>
                </a>

                <a href="/Admin/Complaints/EmployeeComplaints" className="bg-white p-6 rounded-lg shadow text-center hover:shadow-xl hover:bg-blue-50 transition cursor-pointer">
                    <h2 className="text-3xl font-bold text-blue-900">{empCount}</h2>
                    <p className="text-gray-500 mt-1">EmployeeComplaints</p>
                    <p className="text-blue-600 text-sm mt-2 font-bold">View Table →</p>
                </a>

                <a href="/Admin/Complaints/StudentComplaints" className="bg-white p-6 rounded-lg shadow text-center hover:shadow-xl hover:bg-blue-50 transition cursor-pointer">
                    <h2 className="text-3xl font-bold text-blue-900">{stdCount}</h2>
                    <p className="text-gray-500 mt-1">StudentComplaints</p>
                    <p className="text-blue-600 text-sm mt-2 font-bold">View Table →</p>
                </a>

                <a href="/Admin/Employees" className="bg-white p-6 rounded-lg shadow text-center hover:shadow-xl hover:bg-blue-50 transition cursor-pointer">
                    <h2 className="text-3xl font-bold text-blue-900">{empTotal}</h2>
                    <p className="text-gray-500 mt-1">Employees</p>
                    <p className="text-blue-600 text-sm mt-2 font-bold">View Table →</p>
                </a>

                <a href="/Admin/Students" className="bg-white p-6 rounded-lg shadow text-center hover:shadow-xl hover:bg-blue-50 transition cursor-pointer">
                    <h2 className="text-3xl font-bold text-blue-900">{stdTotal}</h2>
                    <p className="text-gray-500 mt-1">Students</p>
                    <p className="text-blue-600 text-sm mt-2 font-bold">View Table →</p>
                </a>

                {/* Naya Card 6 - Pending */}
                <a href="/Admin/Complaints/PendingComplaints" className="bg-white p-6 rounded-lg shadow text-center hover:shadow-xl hover:bg-yellow-50 transition cursor-pointer">
                    <h2 className="text-3xl font-bold text-yellow-600">{pending}</h2>
                    <p className="text-gray-500 mt-1">Pending Complaints</p>
                    <p className="text-yellow-600 text-sm mt-2 font-bold">View Table →</p>
                </a>

                {/* Naya Card 7 - Solved */}
                <a href="/Admin/Complaints/SolvedComplaints" className="bg-white p-6 rounded-lg shadow text-center hover:shadow-xl hover:bg-green-50 transition cursor-pointer">
                    <h2 className="text-3xl font-bold text-green-600">{solved}</h2>
                    <p className="text-gray-500 mt-1">Solved Complaints</p>
                    <p className="text-green-600 text-sm mt-2 font-bold">View Table →</p>
                </a>

                {/* Naya Card 8 - Rejected */}
                <a href="/Admin/Complaints/RejectedComplaints" className="bg-white p-6 rounded-lg shadow text-center hover:shadow-xl hover:bg-red-50 transition cursor-pointer">
                    <h2 className="text-3xl font-bold text-red-600">{rejected}</h2>
                    <p className="text-gray-500 mt-1">Rejected Complaints</p>
                    <p className="text-red-600 text-sm mt-2 font-bold">View Table →</p>
                </a>
                {/* <a href="/Admin/Complaints/GetComplaintsByid" className="bg-white p-6 rounded-lg shadow text-center hover:shadow-xl hover:bg-red-50 transition cursor-pointer">
                    <h2 className="text-3xl font-bold text-red-600">Search Complaints</h2>
                    <p className="text-gray-500 mt-1">Get Complaint By Id</p>
                    <p className="text-red-600 text-sm mt-2 font-bold">View →</p>
                </a> */}

            </div>
        </div>
    )
}