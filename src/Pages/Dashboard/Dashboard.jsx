import { useNavigate } from "react-router-dom";
import EmployeeList from "../../Components/EmployeeList/EmployeeList";
import "./Dashboard.css"

function Dashboard() {
  const navigate=useNavigate()
  const handleLogout=()=>{
  localStorage.removeItem("isAuthenticated");
  navigate("/")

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
      <EmployeeList />
    </div>
  </main>
</div>
  );
}

export default Dashboard;