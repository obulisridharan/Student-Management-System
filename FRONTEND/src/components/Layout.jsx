
import { NavLink, Outlet } from "react-router-dom";
import "../App.css";

function Layout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🎓 EduManage</h2>
        <p className="menu-title">MAIN MENU</p>

        <NavLink to="/" end className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          📊 Dashboard
        </NavLink>

        <NavLink to="/students" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          👨‍🎓 Students
        </NavLink>

        <NavLink to="/courses" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          📚 Courses
        </NavLink>

        <NavLink to="/attendance" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          📅 Attendance
        </NavLink>

        <NavLink to="/reports" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          📈 Reports
        </NavLink>

        <p className="sidebar-footer">
          Student Management System
        </p>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
