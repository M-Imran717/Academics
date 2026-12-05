
import { LogOut } from "@/app/Account/logout/logout";
import Link from "next/link";

export default function UserNavbar() {
    return (
        <nav className="bg-blue-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
            {/* Left - Logo */}
            <h1 className="text-xl font-bold">CCMS - KUST</h1>

            {/* Center - Links */}
            <div className="flex gap-6">
                <Link href="/User" className="hover:text-blue-300">Home</Link>
                <Link href="/User/FileComplaint" className="hover:text-blue-300">File Complaint</Link>
                <Link href="/User/MyComplaints" className="hover:text-blue-300">My Complaints</Link>
            </div>

            {/* Right - Logout */}
            <form action={LogOut}>
                <button className="bg-red-600 px-4 py-2 rounded hover:bg-red-700">Logout</button>
            </form>
        </nav>
    )
}