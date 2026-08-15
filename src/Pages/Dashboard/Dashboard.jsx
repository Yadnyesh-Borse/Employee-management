import { useNavigate } from "react-router-dom";
import EmployeeList from "../../Components/EmployeeList/EmployeeList";
import "./Dashboard.css"
import { useState } from "react";
import AddEmployee from "../../Components/AddEmployee/AddEmployee";

function Dashboard() {
  const[employeedata,setEmployeedata]=useState([
    {
            id:101,
            name:"Yadnyesh Borse",
            email:"yanyesh123@gmail.com",
            role:"Frontend Developer"
        },
        {
            id:102,
            name:"Gauri Borse",
            email:"gauri123@gmail.com",
            role:"Backend Developer"
        },
        {
            id:103,
            name:"Gaurav Borse",
            email:"gaurav123@gmail.com",
            role:"API Developer"
        },])
  const navigate=useNavigate()
  const handleLogout=()=>{
  localStorage.removeItem("isAuthenticated");
  navigate("/")

  }

  //Add Employee
  const handleAddEmployee=(newEmployee)=>{
      setEmployeedata([...employeedata,newEmployee])

     }  


  return (
    <div className="dashboard-container">
  <header className="dashboard-header">
    <h1 className="dashboard-title">
      Employee Management System
    </h1>

    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  </header>

  <main className="dashboard-content">
    <h2 className="dashboard-welcome">
      Welcome to Dashboard
    </h2>
 
    <div className="employee-list-wrapper">
      <EmployeeList employeedata={employeedata}/>
    </div>
    <AddEmployee onAddEmployee={handleAddEmployee}/>
  </main>
</div>
  );
}

export default Dashboard;