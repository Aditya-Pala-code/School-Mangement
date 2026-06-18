import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import "../Css/fee.css"

function Fees() {
  return (
    <div>

      <ul className="fees-menu">
        <li><NavLink to="feehead">Fee-head</NavLink></li>
        <li><NavLink to="setfee">Set-fee</NavLink></li>
        <li><NavLink to="feeassgin">Fee-Assign</NavLink></li>
        <li><NavLink to="studentlists">Pay-fee</NavLink></li>
        <li><NavLink to="dailyFeePayment">Daily-Payment</NavLink></li>
        <li><NavLink to="dateWisePayment">All-Payment</NavLink></li>
        <li><NavLink to="duesReport">Dues_Report</NavLink></li>
      </ul>

      <Outlet/>

    </div>
  )
}

export default Fees
