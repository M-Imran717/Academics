'use server'
import clientPromise from "@/app/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
export async function Login(formdata:FormData) {
    const email = formdata.get('email') as string;
    const password = formdata.get('password') as string;

    const client = await clientPromise;
    const database = client.db("CampusComplaintManagementSystem");
    const Account = database.collection("Account");
    const user = await Account.findOne({email:email,password:password});
    if(!user){
        revalidatePath("/Account/singup")
        redirect("/Account/signup")
    }

    let role = user.role;
    const cookieStore = await cookies();
    cookieStore.set({
      name: "session",
      value: JSON.stringify({email:email,role:role}),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });

    if(role === "Admin"){
        revalidatePath("/Admin")
        redirect("/Admin")
    }else{
      revalidatePath("/Home")
      redirect("/Home")
    }
}