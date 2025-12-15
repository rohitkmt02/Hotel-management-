import React, { useEffect, useState } from 'react';
import { Container, Typography, Grid, Paper } from '@mui/material';
import axios from 'axios';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalBookings: 0, revenue: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/bookings`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const bookings = res.data;
                const revenue = bookings.reduce((acc, b) => acc + (b.status === 'Paid' ? 100 : 0), 0); // Mock price
                setStats({ totalBookings: bookings.length, revenue });
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>
            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h6">Total Bookings</Typography>
                        <Typography variant="h3">{stats.totalBookings}</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h6">Total Revenue</Typography>
                        <Typography variant="h3">${stats.revenue}</Typography>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default AdminDashboard;
