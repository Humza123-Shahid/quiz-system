import React,{ useState, useEffect}from 'react';
import { Link, useNavigate } from "react-router-dom";


const Sidebar = () => {
   let navigate=useNavigate();
   const [selectedTab, setSelectedTab] = useState(
    localStorage.getItem("activeTab") || "Dashboard"
  );
   useEffect(() => {
    localStorage.setItem("activeTab", selectedTab);
  }, [selectedTab]);

   const handleLogout = () => {
        localStorage.removeItem("token");
        sessionStorage.setItem("reloaded", "false");
        setSelectedTab("login")
         navigate('/login')
        // Optionally, redirect to a login page or home page after logout
        // history.push('/login'); // If using useHistory hook
      };
      const SelectedTab = (abc) => {
        
        setSelectedTab(abc)
        // Optionally, redirect to a login page or home page after logout
        // history.push('/login'); // If using useHistory hook
      };
  return(
  <div className="bg-dark text-white p-3 vh-100" style={{ width: '250px',backgroundColor: '#2c3e50',
        color: 'white',
        height: '100vh',
        position: 'sticky',
        top: 0,
        padding: '1rem',
        overflow: 'hidden',}}>
    <h4 className="mb-4">Admin Dashboard</h4>
    <ul className="nav flex-column">
      <li className="nav-item mb-2">
        <Link className="nav-link text-white" to="dashboard" onClick={()=>SelectedTab("dashboard")}><i className="fas fa-tachometer-alt me-2"></i> Dashboard</Link>
      </li>
      <li className="nav-item mb-2">
        <Link className="nav-link text-white" to="questions" onClick={()=>SelectedTab("questions")}><i className="fas fa-question me-2"></i> Questions</Link>
      </li>
      <li className="nav-item mb-2">
        <Link className="nav-link text-white" to="quizzes" onClick={()=>SelectedTab("quizzes")}><i className="fas fa-lightbulb me-2"></i> Quizzes</Link>
      </li>
      <li className="nav-item mb-2">
        <Link className="nav-link text-white" to="reports" onClick={()=>SelectedTab("reports")}><i className="fas fa-chart-line me-2"></i> Reports</Link>
      </li>
      <li className="nav-item mb-2">
        <Link className="nav-link text-white" to="login" onClick={handleLogout}><i className="fas fa-sign-out me-2"></i>Logout</Link>
      </li>
    </ul>
  </div>
  );
};

export default Sidebar;