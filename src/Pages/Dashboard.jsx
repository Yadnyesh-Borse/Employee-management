import { useNavigate } from "react-router-dom";


function Dashboard() {
  const navigate=useNavigate()
  const hadndleLogout=()=>{
  localStorage.removeItem("isAuthenticated");
  navigate("/")

  }
  return (
    <div>
      <h1>
        Employee Management System
      </h1>

      <h2>
        Welcome to Dashboard
      </h2>
      <button onClick={hadndleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;