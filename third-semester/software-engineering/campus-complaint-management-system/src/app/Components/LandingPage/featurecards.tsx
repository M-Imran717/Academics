export default function FeatureCards() {
    return (
        <section className="flex justify-between gap-4 p-8 bg-gray-50">

            <div className="bg-white shadow-md rounded-lg p-6  hover:bg-blue-500/50 hover:border-1 hover:shadow-xl hover:-translate-y-2 transition duration-500">
                <h3 className="font-bold text-lg">Complain Easily</h3>
                <p>File your complaint in just 2 minutes - No long queue, no paperwork!</p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-6  hover:bg-blue-500/50 hover:border-1 hover:shadow-xl hover:-translate-y-2 transition duration-500">
                <h3 className="font-bold text-lg">We Are Here To Help You</h3>
                <p>Your complaint will directly reach the right department!</p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-6  hover:bg-blue-500/50 hover:border-1 hover:shadow-xl hover:-translate-y-2 transition duration-500">
                <h3 className="font-bold text-lg">Track Your Complaint</h3>
                <p>Track with your Complaint ID - Pending, In Progress or Resolved!</p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-6  hover:bg-blue-500/50 hover:border-1 hover:shadow-xl hover:-translate-y-2 transition duration-500">
                <h3 className="font-bold text-lg">Fast & Transparent</h3>
                <p>You will know at every step where your complaint has reached!</p>
            </div>

        </section>
    )
}