import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Rooms from './pages/Rooms/Rooms'
import BookRoom from './pages/Rooms/BookRoom'
import MyBookings from './pages/Bookings/MyBookings'
import AdminDashboard from './pages/Admin/Dashboard'
import ManageRooms from './pages/Admin/ManageRooms'
import ManageBookings from './pages/Admin/ManageBookings'
import { useAuth } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import AdminRoute from './components/AdminRoute'
import { ThemeContextProvider } from './context/ThemeContext'
import Topbar from './components/mui/Topbar'

import Profile from './pages/Profile'
import SearchPage from './pages/SearchPage'
import HostDashboard from './pages/HostDashboard'
import NewAdminDashboard from './pages/AdminDashboard'

export default function App() {
  return (
    <ThemeContextProvider>
      <div>
        <Topbar />

        <main style={{ padding: 16 }}>
          <div className="container mt-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/rooms" element={<Rooms />} />
              <Route path="/rooms/book/:id" element={<PrivateRoute><BookRoom /></PrivateRoute>} />
              <Route path="/my-bookings" element={<PrivateRoute><MyBookings /></PrivateRoute>} />
              <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />

              <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/admin/rooms" element={<AdminRoute><ManageRooms /></AdminRoute>} />
              <Route path="/admin/bookings" element={<AdminRoute><ManageBookings /></AdminRoute>} />

              <Route path="/search" element={<SearchPage />} />
              <Route path="/host" element={<PrivateRoute><HostDashboard /></PrivateRoute>} />
              <Route path="/admin/analytics" element={<AdminRoute><NewAdminDashboard /></AdminRoute>} />
            </Routes>
          </div>
        </main>
      </div>
    </ThemeContextProvider>
  )
}
