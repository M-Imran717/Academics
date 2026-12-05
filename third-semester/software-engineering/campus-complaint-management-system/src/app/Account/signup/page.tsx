'use client'
import { useState } from "react"
export default function PageName() {
    const [role,setRole] = useState<string>('')
    return(
        <div>fill the form below to create an account
            <h1>Select Role</h1>
            <button onClick={()=>{setRole("Student")}}>Student</button>
            <button onClick={()=>{setRole("Employee")}}>Employee</button>
            {role==="Student" &&(
                <form action="">
                    <input type="text" name={'Id'} placeholder="Enter Your RegId"/>
                    <input type="text" name={'name'} placeholder="Enter Your Name" />
                    <input type="text" name={'dept'} placeholder="Enter Your Department"/>
                    <input type="text" name={'program'} placeholder="Enter Your Program" />
                    <input type="text" name={'semester'} placeholder="Enter Your Semester" />
                    <input type="text" name={'cgpa'} placeholder="Enter Your CGPA"/>
                    <input type="text" name={'contact'} placeholder="Enter Your Contact No" />
                    <input type="text" name={'email'} placeholder="Enter Your Email" />
                    <input type="text" name={'address'} placeholder="Enter Your Address" />
                    <input type="text" disabled value={role} />
                    <button type="submit">SignUp</button>
                </form>
            )}
            {role === "Employee"&&(
                <form action="">
                    <input type="text" name={'Id'} placeholder="Enter Your RegId"/>
                    <input type="text" name={'name'} placeholder="Enter Your Name" />
                    <input type="text" name={'dept'} placeholder="Enter Your Department"/> 
                    <input type="text" name={'contact'} placeholder="Enter Your Contact No" />
                    <input type="text" name={'email'} placeholder="Enter Your Email" />
                    <input type="text" name={'address'} placeholder="Enter Your Address" />
                    <input type="text" name={'designation'} placeholder="Enter Your Designation" />
                    <input type="text" disabled value={role} />name
                    <button type="submit">SignUp</button>                                       
                </form>
            )}
        </div>
    )
   
}