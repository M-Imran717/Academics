'use client';
import { useEffect, useState } from "react";
import UserNavbar from "@/app/Components/User/navbar";
import { GetAllComplains } from "../user";
import { ComplaintType } from "@/app/DataTypes/complainttype";
import ShowRecentComplains from "@/app/Components/User/showRecentComplains";

export default function MyComplaints() {
    const [all, setall] = useState<ComplaintType[]>([]);

    useEffect(() => {
        const load = async () => {
            const fetched = await GetAllComplains();
            setall(fetched);
        }
        load();
    }, []);
    console.log(all)
    return (
        <div className="min-h-screen bg-gray-100">
            <UserNavbar />

            <div className="p-6">
                <h1 className="text-3xl font-bold text-blue-900">My Complaints</h1>
                <p className="text-gray-500 mt-1">Total Complains: {all.length}</p>
          
               
                <div className="mt-6">
                    
                    <ShowRecentComplains recentComplains={all} />
                </div>
            </div>
        </div>
    )
}