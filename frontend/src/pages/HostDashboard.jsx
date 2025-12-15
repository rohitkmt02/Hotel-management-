import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, Grid, Paper, TextField, Box } from '@mui/material';
import axios from 'axios';

const HostDashboard = () => {
    const [properties, setProperties] = useState([]);
    const [newProperty, setNewProperty] = useState({ name: '', address: '', latitude: '', longitude: '', price: '' });

    useEffect(() => {
        // Fetch host properties (mock or real endpoint needed)
        // For now, we can use the search endpoint or a specific 'my-properties' endpoint
        // Assuming we implement 'GET /properties/my' later.
    }, []);

    const handleAddProperty = async () => {
        try {
            const token = localStorage.getItem('token'); // Assuming auth token is stored
            await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/properties`, newProperty, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Property added!');
        } catch (err) {
            console.error(err);
            alert('Failed to add property');
        }
    };

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>Host Dashboard</Typography>

            <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6">Add New Property</Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                        <TextField fullWidth label="Name" onChange={(e) => setNewProperty({ ...newProperty, name: e.target.value })} />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <TextField fullWidth label="Address" onChange={(e) => setNewProperty({ ...newProperty, address: e.target.value })} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField fullWidth label="Latitude" onChange={(e) => setNewProperty({ ...newProperty, latitude: e.target.value })} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField fullWidth label="Longitude" onChange={(e) => setNewProperty({ ...newProperty, longitude: e.target.value })} />
                    </Grid>
                    <Grid item xs={12}>
                        <Button variant="contained" onClick={handleAddProperty}>Add Property</Button>
                    </Grid>
                </Grid>
            </Paper>

            <Typography variant="h6">My Properties</Typography>
            {/* List properties here */}
        </Container>
    );
};

export default HostDashboard;
