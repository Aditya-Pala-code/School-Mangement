import "../Css/StudentDasboard.css";

function StudentDashboard() {
  return (
    <div className="student-dashboard-container">
      {/* Sidebar */}
      <aside className="student-sidebar">
        <h2 className="student-logo">Student</h2>
        <ul className="student-menu">
          <li>Dashboard</li>
          <li>My Classes</li>
          <li>Attendance</li>
          <li>Marks</li>
          <li>Fees</li>
          <li>Logout</li><picture>
            <source media="(min-width: )" srcset="" />
            <img src="" alt="" />
          </picture>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="student-main">
        <h1>Welcome, Student!</h1>

        <div className="student-cards">
          <div className="student-card">
            <h3>My Classes</h3>
            <p>4</p>
          </div>

          <div className="student-card">
            <h3>Attendance</h3>
            <p>95%</p>
          </div>

          <div className="student-card">
            <h3>Pending Fees</h3>
            <p>₹12,000</p>
          </div>

          <div className="student-card">
            <h3>Recent Marks</h3>
            <p>88%</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default StudentDashboard;
