import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Paper, Typography, Box, Avatar, Divider } from '@mui/material'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'

export default function Profile() {
    const { user } = useAuth()

    if (!user) {
        return <Typography>Loading...</Typography>
    }

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56, mr: 2 }}>
                        <AccountCircleIcon fontSize="large" />
                    </Avatar>
                    <Typography variant="h4" component="h1">
                        My Profile
                    </Typography>
                </Box>

                <Divider sx={{ mb: 3 }} />

                <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Name
                    </Typography>
                    <Typography variant="h6">
                        {user.name}
                    </Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Email
                    </Typography>
                    <Typography variant="h6">
                        {user.email}
                    </Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Role
                    </Typography>
                    <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>
                        {user.role}
                    </Typography>
                </Box>
            </Paper>
        </Box>
    )
}
