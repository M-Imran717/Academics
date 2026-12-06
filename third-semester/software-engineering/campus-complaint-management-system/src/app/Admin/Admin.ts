'use server';

import clientPromise from "../lib/db"
import { ComplaintType } from "../DataTypes/complainttype"
import { cookies } from "next/headers";
export async function GetTotalComplaints() {
    const client = await clientPromise;
    const database =   client.db("CampusComplaintManagementSystem");
    const complaints = database.collection<ComplaintType>("Complaint");
    const allcomplaints = await complaints.find({}).toArray()
    return allcomplaints;
}


export async function SolvedComplaints() {
    const allcomplaints = await GetTotalComplaints()
    const solvedComplaints = allcomplaints.filter((c)=>(c.status === "Solved"))
    return solvedComplaints
}

export async function PendingCompliants() {
    const allcomplaints = await GetTotalComplaints()
        const pendingComplaints = allcomplaints.filter((c)=>(c.status === "Pending"))
    return pendingComplaints
}

export async function RejectedCompliants() {
    const allcomplaints = await GetTotalComplaints()
        const rejectedComplaints = allcomplaints.filter((c)=>(c.status === "Rejected"))
    return rejectedComplaints
}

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

export async function GetTotalStudent() {
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const studentsCollection = database.collection("Student");
    const student = await studentsCollection.find({}).toArray();
    return student;
}

export async function GetTotalEmployee() {
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const employeeCollection = database.collection("Employee");
    const employees = await employeeCollection.find({}).toArray();
    return employees;
}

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