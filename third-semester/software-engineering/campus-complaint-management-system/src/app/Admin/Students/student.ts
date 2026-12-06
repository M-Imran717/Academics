'use server';
import clientPromise from "@/app/lib/db";
//function to get the total student in the campus
export async function GetTotalStudent() {
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const studentsCollection = database.collection("Student");
    const student = await studentsCollection.find({}).toArray();
    return student;
}
