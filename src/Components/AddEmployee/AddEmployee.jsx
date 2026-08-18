import { useEffect, useState } from "react"
import "./AddEmployee.css"

function AddEmployee({onAddEmployee,selectedEmp,onUpdateEmployee}) {
   
   const[name,setName]=useState("")
   const[email,setEmail]=useState("")
   const[role,setRole]=useState("")
   const[error,setError]=useState({
       name:"",
       email:"",
       role:""
   })
   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   const nameRegex = /^[A-Za-z\s]+$/;
const roleRegex = /^[A-Za-z\s]+$/;

   useEffect(()=>{
    if(selectedEmp){
      setName(selectedEmp.name)
      setEmail(selectedEmp.email)
      setRole(selectedEmp.role)
    }
    else{
      setName("")
      setEmail("")
      setRole("")
    }
   },[selectedEmp])

   const handlesubmit=(e)=>{
    e.preventDefault()
    const newError={
      name:"",
      email:"",
      role:"",

    }
    let isValid=true;
    if(!name.trim()){
      newError.name="Name is required";
      isValid=false
    }
    else if(!nameRegex.test(name)){
      newError.name="Name should contain only letters";
      isValid=false
    }
    if(!email.trim()){
      newError.email="Email is required";
      isValid=false;
    }
    else if(!emailRegex.test(email)){
      newError.email="Please enter a valid email";
      isValid=false
    }
    if(!role.trim()){
      newError.role="Role is required"
       isValid=false;
    }
    else if(!roleRegex.test(role)){
      newError.role="Role should contain only letters";
      isValid=false
    }
    setError(newError)
    if(!isValid){
      return;
    }
     const employee={
        id:selectedEmp?selectedEmp.id:Date.now(),
        name,
        email,
        role,
     }
       
     if(selectedEmp){
      onUpdateEmployee(employee)
     }
     else{
        onAddEmployee(employee)
     }
      setName("")
      setEmail("")
      setRole("")
     
      setError({
  name: "",
  email: "",
  role: ""
});
   
    
   }

  return (
    <div className="AddEmployee-box">
      <form onSubmit={handlesubmit}>
        <span>Name</span>
          <input type="text" value={name}
           onChange={(e)=>{setName(e.target.value);setError((prev)=>({...prev,name:""}))}} />
           {
            error.name && <p>{error.name}</p>
           }
          <span>Email</span>
          <input type="email" value={email}
          onChange={(e)=>{setEmail(e.target.value);setError((prev)=>({...prev,email:""}))}}  />
          {
            error.email && <p>{error.email}</p>
           }
          <span>Role</span>
          <input type="text" value={role}
          onChange={(e)=>{setRole(e.target.value);setError((prev)=>({...prev,role:""}))}}  />
          {
            error.role && <p>{error.role}</p>
           }
          <button type="submit">{selectedEmp?"Update Employee":"Add Employee" }</button>

      </form>

      
    </div>
  )
}

export default AddEmployee
