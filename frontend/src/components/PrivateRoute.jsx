import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import CircularProgress from '@mui/material/CircularProgress'
import Box from '@mui/material/Box'

export default function PrivateRoute({ children }) {
  const { user } = useAuth()
  // user === undefined -> still checking session
  if (user === undefined) return (
    <Box sx={{ display:'flex', justifyContent:'center', alignItems:'center', height: '50vh' }}>
      <CircularProgress />
    </Box>
  )
  if (user === null) return <Navigate to="/login" replace />
  return children
}
