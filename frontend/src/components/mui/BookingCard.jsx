import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'

export default function BookingCard({ booking, onCancel, onView }){
  return (
    <Card>
      <CardContent>
        <Box sx={{ display:'flex', justifyContent:'space-between' }}>
          <div>
            <Typography variant="h6">Booking #{booking.id}</Typography>
            <Typography variant="body2" color="text.secondary">Room: {booking.room_id}</Typography>
            <Typography variant="body2" color="text.secondary">{booking.check_in} → {booking.check_out}</Typography>
          </div>
          <Chip label={booking.status} color={booking.status === 'Pending' ? 'warning' : booking.status === 'Confirmed' ? 'success' : 'default'} />
        </Box>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={onView}>Details</Button>
        {booking.status !== 'Cancelled' && <Button size="small" color="error" onClick={() => onCancel && onCancel(booking.id)}>Cancel</Button>}
      </CardActions>
    </Card>
  )
}
