'use server';
//function to get all the employees complaint

import { GetTotalComplaints } from "../../Admin";
import { ComplaintType } from "@/app/DataTypes/complainttype";
import clientPromise from "@/app/lib/db";
export async function GetAllEmpployeeComplaints() {
    const allcomplaints = await GetTotalComplaints();
const employee = []
for(const complain of allcomplaints){
  if(complain.complainerType === "Employee"){
    employee.push(complain)
  }
}
return employee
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