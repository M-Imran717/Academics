'use server'

import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { revalidatePath } from "next/cache"

export  async function LogOut(){
   const cookieStore = await cookies()
   cookieStore.delete("session")
   revalidatePath("/")
   redirect("/")
}