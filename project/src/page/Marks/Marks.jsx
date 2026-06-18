import React from 'react'
import { NavLink,Outlet } from 'react-router'

export default function Marks() {
  return (
    <div>
      <ul>
        <li><NavLink to="addMarks">Add-Marks</NavLink></li>
        <li><NavLink to="">See marks</NavLink></li>
      </ul>

      <Outlet/>
    </div>
  )
}
