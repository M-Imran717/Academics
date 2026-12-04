"use client"

export default function Hero() {
    return (
        <section className="bg-[url('/kustofficial_cover.jpg')] bg-cover bg-center bg-no-repeat">
          
            <div className="bg-black/50 text-white p-12 flex justify-between items-center">

              
                <div>
                    <h1 className="text-4xl font-bold">File Your Complaint Easily!</h1>
                    <p className="mt-4">
                        Report any campus problem - Classroom, Lab, Cleanliness, or IT - and track its status online.
                    </p>
                    <div className="mt-6 flex gap-4">
                        <button className="bg-blue-600 text-white px-6 py-2 rounded">File a Complaint</button>
                        <button className="bg-white text-black px-6 py-2 rounded">Track Complaint</button>
                    </div>
                </div>

                

            </div>
        </section>
    )
}