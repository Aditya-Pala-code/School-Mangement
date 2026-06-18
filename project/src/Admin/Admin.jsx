import { useState } from "react";
import Button from "../component/Button";
import Input from "../component/Input";
import "../css/Admin.css";
import { useNavigate, NavLink } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // 🔥 IMPORTANT
      body: JSON.stringify({ adminId, password }),
    });

    const data = await res.json();

    //success backend se aa raha hai {success:true}
    if (data.success) {
        navigate("/adasboard/dashboard");

      // location.href("/adasboard/dasboard");
    } else {
      alert("Invalid Admin ID or Password");
      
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
            value={adminId}
            onChange={(e) => setAdminId(e.target.value)}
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

export default Admin;
