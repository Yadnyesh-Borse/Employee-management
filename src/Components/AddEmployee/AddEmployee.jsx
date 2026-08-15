import { useState } from "react"

function AddEmployee({onAddEmployee}) {
   const[name,setName]=useState("")
   const[email,setEmail]=useState("")
   const[role,setRole]=useState("")

   const handlesubmit=(e)=>{
    e.preventDefault()
     const newEmployee={
        id:Date.now(),
        name,
        email,
        role,
     }
      onAddEmployee(newEmployee)
   
    
   }

  return (
    <div className="AddEmployee-box">
      <form onSubmit={handlesubmit}>
        <span>Name</span>
          <input type="text" value={name}
           onChange={(e)=>setName(e.target.value)} />
          <span>Email</span>
          <input type="email" value={email}
          onChange={(e)=>setEmail(e.target.value)}  />
          <span>Role</span>
          <input type="text" value={role}
          onChange={(e)=>setRole(e.target.value)}  />
          <button type="submit">Add Employee</button>

      </form>

      
    </div>
  )
}

export default AddEmployee
