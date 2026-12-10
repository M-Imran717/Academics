'use server';

import { GetTotalComplaints } from "../../Admin"
//function to get the solved complaints
export async function SolvedComplaints() {
    const allcomplaints = await GetTotalComplaints()
    const solvedComplaints = allcomplaints.filter((c)=>(c.status === "Solved"))
    return solvedComplaints
}