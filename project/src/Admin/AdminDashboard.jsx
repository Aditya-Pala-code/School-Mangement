import { NavLink, Outlet } from "react-router";
import "../Css/AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">Admin</h2>
        <ul className="menu">
          <li><NavLink to="dashboard">Dashboard</NavLink></li>
          <li><NavLink to="classes">Students</NavLink></li>
          <li><NavLink to="teacher">Teachers</NavLink></li>
          <li><NavLink to="fees">Fees</NavLink></li>
          <li>Marks</li>
          <li><NavLink to="/">Logout</NavLink></li>
        </ul>
      </aside>

      {/* Main content */}
      <div>
      <Outlet/>
      </div>
    </div>
  );
}

export default AdminDashboard;
