'use server'

import { cookies } from "next/headers";
import clientPromise from "../lib/db";
import { ComplaintType } from "../DataTypes/complainttype";
async function GetMyId() {
    const cookieStore = await cookies();
    const session: string | undefined = cookieStore.get("session")?.value;
    const { email, role } = session ? JSON.parse(session) : {};

    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const student = database.collection("Student");
    const employee = database.collection("Employee");

  
    let myId;

if (role === "Student") {
    const std = await student.findOne({ email: email });
    myId = std?.std_Id;
}
else if (role === "Employee") {
    const emp = await employee.findOne({ email: email });
    myId = emp?.emp_Id;
}

    return myId;
}

export async function GetAllComplains(){
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const complain = database.collection<ComplaintType>("Complaint");
    const myId = await GetMyId()
    const allcomplaints = await complain.find({complainerId:myId}).toArray();
    console.log("Mera ID:", myId);
     console.log("Mili hui Complaints:", allcomplaints); 
    return allcomplaints 
} 


export async function TotalComplaints(){
 const allcomplaints = await GetAllComplains();
 return allcomplaints.length

}

export async function Pending() {
    const allcomplaints = await GetAllComplains();
    const pendingComplains = allcomplaints.filter((c)=>(c.status === "Pending"))
    return pendingComplains.length
} 

export async function Solved() {
    const allcomplaints = await GetAllComplains()
    const solvedComplains = allcomplaints.filter((c)=>(c.status === "Solved"))
    return solvedComplains.length
}

export async function UserName() {
    const cookieStore = await cookies();
    const session: string | undefined = cookieStore.get("session")?.value;
    const { email, role } = session ? JSON.parse(session) : {};
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const student = database.collection("Student");
    const employee = database.collection("Employee");
    if(role === "Student"){
        const std = await student.findOne({email:email});
        if(std)
        {
            const name = std.name
            return name
        }
    }else if(role === "Employee"){
        const emp = await employee.findOne({email:email});
        if(emp){
            const name = emp.name
            return name
        }
    }
}

