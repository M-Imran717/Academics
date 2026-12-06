'use server';
import { GetTotalComplaints } from "../../Admin";
//function to get the pending complaints 
export async function PendingCompliants() {
    const allcomplaints = await GetTotalComplaints()
        const pendingComplaints = allcomplaints.filter((c)=>(c.status === "Pending"))
    return pendingComplaints
}
