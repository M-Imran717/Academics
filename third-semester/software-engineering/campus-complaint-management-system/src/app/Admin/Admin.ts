'use server';

import clientPromise from "../lib/db"
import { ComplaintType } from "../DataTypes/complainttype"
import { cookies } from "next/headers";
//function to get the total complaints
export async function GetTotalComplaints() {
    const client = await clientPromise;
    const database =   client.db("CampusComplaintManagementSystem");
    const complaints = database.collection<ComplaintType>("Complaint");
    const allcomplaints = await complaints.find({}).toArray()
    return allcomplaints;
}

//function to get the solved complaints
export async function SolvedComplaints() {
    const allcomplaints = await GetTotalComplaints()
    const solvedComplaints = allcomplaints.filter((c)=>(c.status === "Solved"))
    return solvedComplaints
}

//function to get the pending complaints 
export async function PendingCompliants() {
    const allcomplaints = await GetTotalComplaints()
        const pendingComplaints = allcomplaints.filter((c)=>(c.status === "Pending"))
    return pendingComplaints
}

// function to get the rejected compaint
export async function RejectedCompliants() {
    const allcomplaints = await GetTotalComplaints()
        const rejectedComplaints = allcomplaints.filter((c)=>(c.status === "Rejected"))
    return rejectedComplaints
}

//function to get all the student complaint
export async function GetAllStudentComplaints(){
const allcomplaints = await GetTotalComplaints();
const student = []
for(const complain of allcomplaints){
  if(complain.complainerType === "Student"){
    student.push(complain)
  }
}
return student
}

//function to get all the employees complaint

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

//function to get the total student in the campus
export async function GetTotalStudent() {
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const studentsCollection = database.collection("Student");
    const student = await studentsCollection.find({}).toArray();
    return student;
}

//function to get the total employees in the campus 
export async function GetTotalEmployee() {
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const employeeCollection = database.collection("Employee");
    const employees = await employeeCollection.find({}).toArray();
    return employees;
}

//function to get the details of the admin
export async function GetAdminDetails() {
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const AdminCollection = database.collection("Admin");
    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;
    const tooken = session?JSON.parse(session):"";
    const email = tooken.email;
    const admin = await AdminCollection.findOne({email:email});
    
    if(admin){
     const Id = admin.admin_id;
     const name = admin.name;
     return {id:Id,name:name}
    }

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