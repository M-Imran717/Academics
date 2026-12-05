'use client'
import {LogOut} from "./logout"

export default function Logout() {
    return (
        <div className="flex justify-center items-center p-4">

            {/* Card - Beech Wala Dabba */}
            <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-sm text-center">

                <h1 className="text-2xl font-bold text-blue-900">Logout</h1>
                <p className="text-gray-500 mt-2">Are Your Want To Logout?</p>

                <form action={LogOut} className="mt-6">
                    <button
                        type="submit"
                        className="w-full bg-red-600 text-white py-3 rounded font-bold hover:bg-red-800 transition duration-300"
                    >
                        Logout
                    </button>
                </form>

                <p className="text-gray-400 text-sm mt-4">To LogIn again visit Login page</p>

            </div>

        </div>
    )
}