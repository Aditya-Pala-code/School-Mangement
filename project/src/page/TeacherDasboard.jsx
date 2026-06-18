import { NavLink, Outlet } from "react-router";
import { useState } from "react";
import "../Css/TeacherDasboard.css";

function TeacherDashboard() {
  const [teacher] = useState(() => {
    return JSON.parse(localStorage.getItem("teacher"));
  });

  return (
    <div className="teacher-container">
      {/* Sidebar */}
      <aside className="teacher-sidebar">
        <h2 className="teacher-logo">
          {teacher ? teacher.teacher_name : "Teacher"}
        </h2>

        {teacher && (
          <div className="teacher-class-box">
            <strong>Class:</strong> {teacher.class_name}
            <br />
            <strong>Section:</strong> {teacher.section}
          </div>
        )}

        <ul className="teacher-menu">
          <li>Dashboard</li>
          <li><NavLink to="myclass">My-class</NavLink></li>
          <li>Students</li>
          <li><NavLink to="studentAttandance">Attendance</NavLink></li>
          <li><NavLink to="marks">Marks</NavLink></li>
          <li><NavLink to="/">Logout</NavLink></li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="teacher-content">
        <Outlet />
      </main>
    </div>
  );
}

export default TeacherDashboard;
