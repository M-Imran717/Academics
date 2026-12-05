'use client';
import UserNavbar from "@/app/Components/User/navbar";
import { TotalComplaints, Pending, Solved, UserName, GetAllComplains } from "./user";
import ShowRecentComplains from "../Components/User/showRecentComplains";
import { useEffect, useState } from "react";
import { ComplaintType } from "../DataTypes/complainttype";
export default function UserHome() {
    const [name,setname] = useState('');
    const [total,settotal] = useState(0);
    const [pending,setpending] = useState(0);
    const [solved,setsolved] = useState(0);
    const [all,setall] = useState<ComplaintType[]>([]);
    const [recent,setrecent] = useState<ComplaintType[]>([]);
    useEffect(()=>{
      const load = async()=>{
        setname(await UserName() || "");
        settotal(await TotalComplaints());
        setpending(await Pending());
        setsolved(await Solved());
        const fetched = await GetAllComplains();
        setall(fetched);
        setrecent(fetched.slice(0,3));
      }
      load();
    },[]) 
    return (
        <div className="min-h-screen bg-gray-100">
            <UserNavbar />

            {/* Welcome Wala Hissa */}
            <div className="p-6">
                <h1 className="text-3xl font-bold text-blue-900">Welcome! {name}</h1>
                <p className="text-gray-500 mt-1">Here You Can Submit Your Complaints</p>

                {/* File Complaint Button */}
                <a href="/User/FileComplaint" className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-800">
                    + File New Complaint
                </a>

                {/* Complaints Wale Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                    <div className="bg-white p-4 rounded-lg shadow">
                        <h2 className="text-2xl font-bold">{total}</h2>
                        <p className="text-gray-500">Total Complaints</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <h2 className="text-2xl font-bold text-yellow-600">{pending}</h2>
                        <p className="text-gray-500">Pending</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <h2 className="text-2xl font-bold text-green-600">{solved}</h2>
                        <p className="text-gray-500">Solved</p>
                    </div>
                </div>

                {/* Recent Complaints */}
                <div className="bg-white p-6 rounded-lg shadow mt-6">
                    <h2 className="text-xl font-bold">Recent Complaints</h2>
                    <ShowRecentComplains recentComplains={recent} />
                </div>
            </div>
        </div>
    )
}