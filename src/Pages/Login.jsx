import React, { useState } from 'react'

function Login() {
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const[error,setError]=useState({
        email:"",
        password:""
    })
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const handleSubmit=(e)=>{
         e.preventDefault()
         const newerror={
        email:"",
        password:""
    }
          let isValid=true
        if(!emailRegex.test(email)){

            newerror.email="Invalid Mail"
            
            
            isValid=false
        }
        if(!regex.test(password)){
             newerror.password="Invalid Password"
            
            isValid=false
        }
        setError(newerror)
        if(isValid){
            alert("Welcome")
        }
        
    }

  return (
    <div>
      <h1>Employee Management System</h1>
      <h2>Login</h2>
    
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Enter Email ID' value={email} 
            onChange={(e)=>{setEmail(e.target.value);setError(prev=>({...prev,email:""}))}} />
            {error.email && <p>{error.email}</p>}
        <input type="password" placeholder='Enter Password' value={password} 
        onChange={(e)=>{setPassword(e.target.value);setError(prev=>({...prev,password:""}))}} />
         {error.password && <p>{error.password}</p>}
        <button type='submit'>Login</button>
        </form>
      
    </div>
  )
}

export default Login
