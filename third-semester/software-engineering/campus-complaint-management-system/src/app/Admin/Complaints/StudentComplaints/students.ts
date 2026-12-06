import clientPromise from "@/app/lib/db";
//function to get the total student in the campus 
export async function GetTotalStudent() {
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const studentCollection = database.collection("Student");
    const students = await studentCollection.find({}).toArray();
    return students;
}