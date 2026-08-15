import React from 'react'
import Login from './Pages/Login'
import { Routes,Route } from 'react-router-dom'
import Dashboard from './Pages/Dashboard'
import ProtectedRoutes from './Components/ProtectedRoutes'



function App() {
  return (
    
      
      <Routes>
        <Route path="/" element={<Login/>} />
         <Route path="/dashboard" element={<ProtectedRoutes><Dashboard/></ProtectedRoutes>} />
      </Routes>
      
    
  )
}

export default App
