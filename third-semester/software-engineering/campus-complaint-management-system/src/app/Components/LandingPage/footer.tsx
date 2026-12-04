"use client";
export default function Footer() {
    return (
        <footer className="bg-blue-900 text-white p-2">
            
            <div className="flex justify-between">

                
                <div>
                    <h2 className="font-bold text-2xl">CCMS</h2>
                    <p>A simple system to solve campus problems quickly.</p>
                </div>

               
                <div className="flex flex-col gap-2">
                    <p className="font-bold text-lg">Quick Links</p>
                    <a href="/Home">Home</a>
                    <a href="/About">About</a>
                    <a href="/Account/Login">Login</a>
                    <a href="/Account/SignUp">Sign Up</a>
                </div>

              
                <div>
                    <h2 className="font-bold text-2xl">Contact</h2>
                    <p>Email: support@kust.edu.pk</p>
                    <p>Phone: 0922-XXXXXX</p>
                    <p>Address: KUST, Kohat</p>
                </div>

            </div>

            <hr className="my-4 border-white/30" />

            
            <div className="text-center">© 2026 Campus Complaint Management System</div>
        </footer>
    )
}