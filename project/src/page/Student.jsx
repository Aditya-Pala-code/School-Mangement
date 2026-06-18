import { useState } from "react";
import Input from "../component/Input";
import Button from "../component/Button";
import "../css/Student.css";
import { useNavigate,NavLink } from "react-router";

function Student() {
  const navigate=useNavigate();
  function handle(){
    navigate("/sdasboard")
  }
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="student-page">
      <div className="login-box">
        <h3>Student Login</h3>

        <form>
          <Input
            type="text"
            placeholder="Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button label="Login" />
        </form>
        <button onClick={handle}>move to dasboard  </button>
      </div>
      <div><NavLink to="/" >X</NavLink></div>
    
    </div>
  );
}

export default Student;
