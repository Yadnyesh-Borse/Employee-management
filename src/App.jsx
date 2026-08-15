import React from 'react'
import Login from './Pages/Login'
import { Routes,Route } from 'react-router-dom'

import ProtectedRoutes from './Components/ProtectedRoutes'
import EmployeeList from './Components/EmployeeList/EmployeeList'
import Dashboard from './Pages/Dashboard/Dashboard'



function App() {
  return (
    
      
      <Routes>
        <Route path="/" element={<Login/>} />
         <Route path="/dashboard" element={<ProtectedRoutes><Dashboard/></ProtectedRoutes>} />
         <Route path="/employeelist" element={<EmployeeList/>} />
         
      </Routes>
      
    
  )
}

export default App
