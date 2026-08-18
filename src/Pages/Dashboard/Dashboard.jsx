import { useNavigate } from "react-router-dom";
import EmployeeList from "../../Components/EmployeeList/EmployeeList";
import "./Dashboard.css"
import { useEffect, useState } from "react";
import AddEmployee from "../../Components/AddEmployee/AddEmployee";

function Dashboard() {
  const[selectedEmp,setSelectedEmp]=useState(null)
  const[search,setSearch]=useState("")
  const[currentPage,setCurrentPage]=useState(1)
  const[employeedata,setEmployeedata]=useState(()=>{
    const savedemployee=localStorage.getItem("employee");
    return savedemployee ? JSON.parse(savedemployee):
    [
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
        },
      ]
  })
  const navigate=useNavigate()
  const handleLogout=()=>{
  localStorage.removeItem("isAuthenticated");
  navigate("/")

  }

  //Add Employee
  const handleAddEmployee=(newEmployee)=>{
      setEmployeedata((prev)=>[...prev,newEmployee])
      alert("Employee Added Succesfully")

     } 
     
  //Edit Employee
  const handleEditEmployee = (emp) => {
  
    setSelectedEmp(emp);
};
   
   //update Employee
   const onUpdateEmployee=(updateEmployee)=>{
     setEmployeedata((prev)=>
      prev.map((emp)=>emp.id === updateEmployee.id ? updateEmployee:emp)
    )
    setSelectedEmp(null)
     
   }
   //Delete Emp
   const onDeleteEmployee=(id)=>{
    const confirmDelete=window.confirm(
        "Are you sure you want to delete this employee?"
    )
    if(!confirmDelete){
      return;
    }
    
    setEmployeedata((prev)=>
    prev.filter((emp)=>emp.id !==id))

   }
   //Search Employee
  
  const filterEmployees=employeedata.filter((emp)=>emp.name.toLowerCase().includes(search.toLowerCase()) ||
  emp.email.toLowerCase().includes(search.toLowerCase())
  ||emp.role.toLowerCase().includes(search.toLowerCase()))
      
  //Pagination feature
  const employeesPerPage=2;
  const indexOfLastEmployee = currentPage *employeesPerPage
  
  const indexOfFirstEmployee =indexOfLastEmployee-employeesPerPage
  
  
   const currentEmployee =filterEmployees.slice(indexOfFirstEmployee,indexOfLastEmployee)
  const totalPages=Math.ceil(
    filterEmployees.length/employeesPerPage
  )
  
    useEffect(()=>{
       if(currentPage >totalPages && totalPages>0){
        setCurrentPage(1)
       }
    },[currentPage,totalPages])

    useEffect(()=>{
       localStorage.setItem("employee",JSON.stringify(employeedata))
    },[employeedata])
 

  return (
    <div className="dashboard-container">
  <header className="dashboard-header">
    <h1 className="dashboard-title">
      Employee Management System
    </h1>
     
     <input className="search-box" type="text" placeholder="Search here..." 
     onChange={(e)=>setSearch(e.target.value)} />
     

    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
    
  </header>

  <main className="dashboard-content">
    <h2 className="dashboard-welcome">
      Welcome to Dashboard
    </h2>
 
    <div className="employee-list-wrapper">
      <EmployeeList searchdata={currentEmployee} onEditEmployee={handleEditEmployee} onDeleteEmployee={onDeleteEmployee}/>
      <div className="pagination">
        <button className="logout-btn" onClick={()=>setCurrentPage((prev)=>prev-1)} disabled={currentPage === 1}
        >Prev</button>
        <span>{currentPage}</span><span>of</span><span>{totalPages}</span>
        <button className="logout-btn" onClick={()=>setCurrentPage((prev)=>prev+1)} disabled={currentPage === totalPages} >Next</button>
      </div>
    </div>
      <div className="add-employee-wrapper">
  <AddEmployee
    onAddEmployee={handleAddEmployee}
    selectedEmp={selectedEmp}
    onUpdateEmployee={onUpdateEmployee}
  />
</div>
  </main>
</div>
  );
}

export default Dashboard;