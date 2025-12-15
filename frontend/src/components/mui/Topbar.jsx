import React from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Switch from '@mui/material/Switch'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import AccountCircle from '@mui/icons-material/AccountCircle'
import { Link as RouterLink } from 'react-router-dom'
import { useThemeContext } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'

export default function Topbar() {
  const { mode, toggleMode } = useThemeContext()
  const { user, logout } = useAuth()
  const [anchorEl, setAnchorEl] = React.useState(null)

  const open = Boolean(anchorEl)
  const handleMenu = (e) => setAnchorEl(e.currentTarget)
  const handleClose = () => setAnchorEl(null)

  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ mb: 3 }}>
      <Toolbar sx={{ bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
        <Typography component={RouterLink} to="/" variant="h6" sx={{ textDecoration: 'none', color: 'text.primary', fontWeight: 700, mr: 2 }}>
          HotelManager
        </Typography>
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
          {(!user || user.role !== 'admin') && (
            <Box component={RouterLink} to="/rooms" sx={{ mx: 1, textDecoration: 'none', color: 'text.secondary' }}>Rooms</Box>
          )}
          {user && user.role !== 'admin' && (
            <Box component={RouterLink} to="/my-bookings" sx={{ mx: 1, textDecoration: 'none', color: 'text.secondary' }}>My Bookings</Box>
          )}
          {user && user.role === 'admin' && (
            <>
              <Box component={RouterLink} to="/admin/rooms" sx={{ mx: 1, textDecoration: 'none', color: 'text.secondary' }}>Manage Rooms</Box>
              <Box component={RouterLink} to="/admin/bookings" sx={{ mx: 1, textDecoration: 'none', color: 'text.secondary' }}>Manage Bookings</Box>
            </>
          )}
        </Box>

        <Switch checked={mode === 'dark'} onChange={toggleMode} inputProps={{ 'aria-label': 'toggle theme' }} />

        {user ? (
          <div>
            <IconButton size="large" aria-label="account" onClick={handleMenu} sx={{ ml: 1 }}>
              <AccountCircle />
            </IconButton>
            <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
              <MenuItem component={RouterLink} to="/profile" onClick={handleClose}>Profile</MenuItem>
              {user.role === 'admin' && <MenuItem component={RouterLink} to="/admin" onClick={handleClose}>Admin Panel</MenuItem>}
              <MenuItem onClick={() => { handleClose(); logout() }}>Logout</MenuItem>
            </Menu>
          </div>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Box component={RouterLink} to="/login" sx={{ textDecoration: 'none' }}>Login</Box>
            <Box component={RouterLink} to="/register" sx={{ textDecoration: 'none' }}>Register</Box>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  )
}
