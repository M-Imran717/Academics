'use server';

import clientPromise from "@/app/lib/db";
import { GetTotalComplaints } from "../../Admin";
//function to get the total student in the campus 
export async function GetTotalStudent() {
    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const studentCollection = database.collection("Student");
    const students = await studentCollection.find({}).toArray();
    return students;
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