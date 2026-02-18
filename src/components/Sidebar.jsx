import { Link } from "react-router-dom";

function Sidebar({ onLogout }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", path: "/dashboard" },
    { id: "exercises", label: "Exercises", path: "/dashboard/exercises" }
  ];

  return (
    <aside className="sidebar">
      <h2 className="brand">Welcome</h2>
      <nav>
        <ul className="nav-list" style={{ listStyle: 'none', padding: 0 }}>
          {navItems.map((item) => (
            <li key={item.id} className="nav-item">
              <Link to={item.path} className="nav-link">
                {item.label}
              </Link>
            </li>
            
          ))}
          
          <li className="nav-item">
            <button className="nav-link logout-btn-link" onClick={onLogout}>
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;