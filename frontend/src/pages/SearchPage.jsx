import React, { useState, useEffect } from 'react';
import { Container, Grid, Paper, TextField, Button, Typography, Box } from '@mui/material';
import Map from '../components/Map';
import axios from 'axios';

const SearchPage = () => {
    const [properties, setProperties] = useState([]);
    const [lat, setLat] = useState(51.505);
    const [lng, setLng] = useState(-0.09);
    const [radius, setRadius] = useState(10000);

    const searchProperties = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/properties/search`, {
                params: { lat, lng, radius }
            });
            setProperties(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        // Get user location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                setLat(position.coords.latitude);
                setLng(position.coords.longitude);
                searchProperties();
            });
        }
    }, []);

    return (
        <Container maxWidth="xl" sx={{ mt: 4, height: '80vh' }}>
            <Grid container spacing={2} sx={{ height: '100%' }}>
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 2, height: '100%', overflow: 'auto' }}>
                        <Typography variant="h5" gutterBottom>Find your stay</Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <TextField
                                label="Latitude"
                                value={lat}
                                onChange={(e) => setLat(e.target.value)}
                                type="number"
                            />
                            <TextField
                                label="Longitude"
                                value={lng}
                                onChange={(e) => setLng(e.target.value)}
                                type="number"
                            />
                            <TextField
                                label="Radius (meters)"
                                value={radius}
                                onChange={(e) => setRadius(e.target.value)}
                                type="number"
                            />
                            <Button variant="contained" onClick={searchProperties}>Search</Button>
                        </Box>

                        <Box sx={{ mt: 4 }}>
                            {properties.map(p => (
                                <Paper key={p.id} sx={{ p: 2, mb: 2, cursor: 'pointer' }}>
                                    <Typography variant="h6">{p.name}</Typography>
                                    <Typography variant="body2">{p.address}</Typography>
                                </Paper>
                            ))}
                        </Box>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={8}>
                    <Paper sx={{ height: '100%' }}>
                        <Map properties={properties} center={[lat, lng]} />
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default SearchPage;
