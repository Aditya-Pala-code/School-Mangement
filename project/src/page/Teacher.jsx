import { useState } from "react";
import Button from "../component/Button";
import Input from "../component/Input";
import "../css/Admin.css";
import { useNavigate, NavLink } from "react-router-dom";

function Teacher() {
  const navigate = useNavigate();

  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/teacher/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.success) {
  localStorage.setItem("token", data.token);
  // console.log(data)
  // console.log(data.token)
  navigate("/tdasboard");
} else {
  alert("Invalid email or password");
}

  }

  return (
    <div className="admin-page">
      <div className="login-box">
        <h3>Admin Login</h3>

        <form id="admin" onSubmit={handleLogin}>
          <Input
            type="text"
            placeholder="Admin ID"
            value={email}
            onChange={(e) => setemail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button label="Login"  />
        </form>
      </div>

      <div>
        <NavLink to="/">X</NavLink>
      </div>
    </div>
  );
}

export default Teacher;
