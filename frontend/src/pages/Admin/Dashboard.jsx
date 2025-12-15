import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminDashboard(){
  return (
    <div>
      <h3>Admin Dashboard</h3>
      <ul>
        <li><Link to="/admin/rooms">Manage Rooms</Link></li>
        <li><Link to="/admin/bookings">Manage Bookings</Link></li>
      </ul>
    </div>
  )
}
