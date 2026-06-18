import React from 'react'
import { NavLink } from 'react-router-dom'

import "../Css/Firstpage.css"

function Firstpage() {
  return (
    <div className="container">
      <h1>School Portal</h1>

      <ul>
        <li><NavLink to="/admin">Admin</NavLink></li>
        <li><NavLink to="/student">Student</NavLink></li>
        <li><NavLink to="/teacher">Teacher</NavLink></li>
      </ul>
    </div>
  )
}

export default Firstpage;
