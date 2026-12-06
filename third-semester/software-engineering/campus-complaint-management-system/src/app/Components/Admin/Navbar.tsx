// src/app/Components/Admin/navbar.tsx

'use client';
import { useEffect, useState } from "react";
import { GetAdminDetails } from "@/app/Admin/Admin";
import { LogOut } from "@/app/Account/logout/logout";
export default function AdminNavbar() {
    const [name, setname] = useState("");
    const [myId, setmyId] = useState("");

    useEffect(() => {
        const load = async () => {
            const details = await GetAdminDetails();
            setmyId(details?.id);
            setname(details?.name);

        }
        load();
    }, []);

    return (
        <div className="bg-blue-900 text-white p-4 flex flex-col sm:flex-row justify-between items-center gap-3">

            
            <div className="text-center sm:text-left">
                <h1 className="text-xl font-bold">Welcome Admin! {name}</h1>
                <p className="text-blue-300 text-sm">ID: {myId}</p>
            </div>

           
                        <form action={LogOut}>
                            <button className="bg-red-600 px-4 py-2 rounded hover:bg-red-700">Logout</button>
                        </form>

        </div>
    )
}