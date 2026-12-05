

'use server'

import clientPromise from "@/app/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
export async function fileCompaint(formData:FormData){
const comp_Id = "CMP-" + Math.floor(1000 + Math.random() * 9000);

  const title = formData.get("title") as string;
    const category = formData.get("category") as string;
    const location = formData.get("location") as string;
    const complainerId = formData.get("complainerId") as string;
    const complainerType = formData.get("complainerType") as string;
    const submissionDate = formData.get("submissiondate") as string;
    const description = formData.get("description") as string;
      const newcomplaint =  {
        comp_Id: comp_Id, 
        title: title,
        category: category,
        location: location,
        description: description,
        status: "Pending",
        complainerId: complainerId,
        complainerType:complainerType,
        submittedDate: submissionDate,
    };

    const client = await clientPromise;
    const db = client.db("CampusComplaintManagementSystem");
    await db.collection("Complaints").insertOne(newcomplaint);
    revalidatePath("/User/MyComplaints");
    redirect("/User/MyComplaints");

}