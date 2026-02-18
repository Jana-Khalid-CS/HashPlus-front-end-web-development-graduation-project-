import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import DashboardHome from "../pages/DashboardHome";
import ExercisesPage from "../pages/ExercisesPage";
import logo from "../assets/logo.png"

function DashboardLayout({ setIsLoggedIn }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
 <div className={!isSidebarOpen ? "sidebar-closed" : ""}>
      <div className="header-corner">
        <button className="toggle-btn" onClick={toggleSidebar}>☰</button>
        <img src={logo} alt="CoAi Logo" className="header-logo" />
      </div>
  <Sidebar onLogout={handleLogout} />
  
  <main className="main-content">
    <Routes>
      <Route path="/" element={<DashboardHome />} />
      <Route path="exercises" element={<ExercisesPage />} />
    </Routes>
  </main>
</div>
  );
}
export default DashboardLayout;