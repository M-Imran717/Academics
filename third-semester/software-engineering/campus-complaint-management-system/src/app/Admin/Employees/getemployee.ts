'use server'
import clientPromise from "@/app/lib/db";
import { ComplaintType } from "@/app/DataTypes/complainttype";
//function to delete the employee
export async function DeleteEmployee(emp_Id: string) {
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const employeeCollection = database.collection("Employee");
    await employeeCollection.deleteOne({ emp_Id: emp_Id });
}

//function to change the status of the complaint
export async function ChangeStatus(comp_Id: string, newStatus: string) {
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const complaints = database.collection<ComplaintType>("Complaint");

    await complaints.updateOne(
        { comp_Id: comp_Id }, 
        { $set: { status: newStatus } } 
    );
}