'use server';
// function to get the rejected compaint
import { GetTotalComplaints } from "../../Admin"
export async function RejectedCompliants() {
    const allcomplaints = await GetTotalComplaints()
        const rejectedComplaints = allcomplaints.filter((c)=>(c.status === "Rejected"))
    return rejectedComplaints
}