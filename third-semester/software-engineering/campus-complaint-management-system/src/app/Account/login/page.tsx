'use client';
import { Login } from "./login";
export default function LogIn() {
    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">

            {/* Card - Beech Wala Dabba */}
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">

                <h1 className="text-3xl font-bold text-center text-blue-900">Login</h1>
                <p className="text-center text-gray-500 mt-2">Welcome back! Please login to continue.</p>

                <form action={Login} className="mt-6 flex flex-col gap-4">

                    <input
                        type="text"
                        name="email"
                        placeholder="Enter Your Email"
                        className="border border-gray-300 rounded px-4 py-3 outline-none focus:border-blue-600 transition duration-300"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Your Password"
                        className="border border-gray-300 rounded px-4 py-3 outline-none focus:border-blue-600 transition duration-300"
                    />
                    
                    <button
                        type="submit"
                        className="bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-800 transition duration-300"
                    >
                        Login
                    </button>

                </form>

                <p className="text-center mt-4 text-gray-500">
                    Don't have an account? <a href="/Account/SignUp" className="text-blue-600 font-bold">Sign Up</a>
                </p>

            </div>

        </div>
    )
}