'use server'

import clientPromise from "@/app/lib/db";
import { StudentType } from "@/app/DataTypes/studenttype";
import { EmployeeType } from "@/app/DataTypes/employeetype";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
export async function SignUp(formdata:FormData){

    const role = formdata.get('role') as string;
    const Id = formdata.get('Id') as string;
    const name = formdata.get('name') as string;
    const contact = formdata.get('contact') as string;
    const address = formdata.get('address') as string;
    const email = formdata.get('email') as string;
    const dept = formdata.get('dept') as string;
    const password = formdata.get('password') as string;
    const client = await clientPromise;
    const database =  client.db("CampusComplaintManagementSystem");
    const Account = database.collection("Account");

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
        const newAccount = {
            email:email,
            password:password,
            role:role
        }
        const exist = await Account.findOne({email:email})
        if(exist){
            revalidatePath('/Account/login')
            redirect('/Account/login')
        }
        await Account.insertOne(newAccount);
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

        const newAccount = {
            email:email,
            password:password,
            role:role
        }
        const exist = await Account.findOne({email:email})
        if(exist){
            revalidatePath('/Account/login')
            redirect('/Account/login')
        }
        await Account.insertOne(newAccount);
        await employee.insertOne(newEmployee)
    }
    revalidatePath('/Account/login')
    redirect('/Account/login')
}