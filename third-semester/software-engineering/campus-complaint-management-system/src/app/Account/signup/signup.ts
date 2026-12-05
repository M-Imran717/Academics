'server action'

import clientPromise from "@/app/lib/db";
import { StudentType } from "@/app/DataTypes/studenttype";
import { EmployeeType } from "@/app/DataTypes/employeetype";
import { Redirect } from "next";
export default async function SignUp(formdata:FormData){

    const role = formdata.get('role') as string;
    const Id = formdata.get('Id') as string;
    const name = formdata.get('name') as string;
    const contact = formdata.get('contact') as string;
    const address = formdata.get('address') as string;
    const email = formdata.get('email') as string;
    const dept = formdata.get('dept') as string;
    const client = await clientPromise;
    const database =  client.db("CampusComplaintManagementSystem");

    if(role === "Student"){


        const program = formdata.get('program') as string;
        const semester = formdata.get('semester') as string;
        const cgpa = formdata.get('cgpa') as string;
        const student =  database.collection<StudentType>("Student");

        const newstudent:StudentType = {
            std_Id:Id,
            name:name,
            dept:dept,
            program:program,
            semester:semester,
            cgpa:cgpa,
            contact_no:contact,
            email:email,
            address:address
        }
        await student.insertOne(newstudent)
    }else if(role === "Employee"){

        const employee =  database.collection<EmployeeType>("Employee");
        const designation = formdata.get('designation') as string;
                const newEmployee:EmployeeType = {
            emp_Id:Id,
            name:name,
            dept:dept,
            designation:designation,
            contact_no:contact,
            email:email,
            address:address
        }

        await employee.insertOne(newEmployee)
    }
    Redirect('/Home')
}