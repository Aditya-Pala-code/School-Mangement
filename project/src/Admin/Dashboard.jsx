import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'   // ✔ correct import
import "../Css/Dashboard.css"

function Dashboard() {
  return (
    <div>

      <ul className="dashboard-navbar">
        <li><NavLink to="addclass">Add-class</NavLink></li>
        <li><NavLink to="addsubject">Add-subject</NavLink></li>
        <li><NavLink to="addsubjectclasswise">Add-subject-classwise</NavLink></li>
      </ul>

      <Outlet/>

    </div>
  )
}

export default Dashboard
