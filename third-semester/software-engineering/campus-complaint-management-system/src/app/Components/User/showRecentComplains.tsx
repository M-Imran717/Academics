import { ComplaintType } from "@/app/DataTypes/complainttype";

export default function ShowRecentComplains({ recentComplains }: { recentComplains: ComplaintType[] }) {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">

            
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gray-100 text-left text-gray-600 text-sm">
                            <th className="px-4 py-3">Complain_Id</th>
                            <th className="px-4 py-3">Title</th>
                            <th className="px-4 py-3">Category</th>
                            <th className="px-4 py-3">Location</th>
                            <th className="px-4 py-3">Submission Date</th>
                            <th className="px-4 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentComplains.map((complain) => (
                            <tr key={complain.comp_Id} className="border-t border-gray-200 hover:bg-gray-50 transition">
                                <th className="px-4 py-3 text-left font-bold text-blue-900">{complain.comp_Id}</th>
                                <th className="px-4 py-3 text-left font-semibold">{complain.title}</th>
                                <th className="px-4 py-3 text-left font-normal">{complain.category}</th>
                                <th className="px-4 py-3 text-left font-normal">{complain.location}</th>
                                <th className="px-4 py-3 text-left font-normal text-gray-500">{complain.submittedDate}</th>
                                <th className="px-4 py-3 text-left">
                                    {complain.status === "Pending" && (
                                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">Pending</span>
                                    )}
                                    {complain.status === "Solved" && (
                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Solved</span>
                                    )}
                                    {complain.status === "Rejected" && (
                                        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold">Rejected</span>
                                    )}
                                    {complain.status === "In Progress" && (
                                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">In Progress</span>
                                    )}
                                </th>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {recentComplains.length === 0 && (
                    <p className="text-center text-gray-400 py-6">There is No any complain</p>
                )}
            </div>
        </div>
    )
}