import React from 'react'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'

export default function RoomCard({ room, onBook }){
  return (
    <Card sx={{ display:'flex', flexDirection:'column', height: '100%' }}>
      <CardMedia component="img" height="140" image={room.image || '/placeholder-room.jpg'} alt={room.room_type} />
      <CardContent sx={{ flexGrow:1 }}>
        <Typography variant="h6">{room.room_number} — {room.room_type}</Typography>
        <Box sx={{ mt:1, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <Typography variant="subtitle1" color="text.secondary">${room.price}/night</Typography>
        </Box>
      </CardContent>
      <CardActions>
        <Button size="small" variant="contained" onClick={() => onBook && onBook(room)}>Book Now</Button>
      </CardActions>
    </Card>
  )
}
