import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../../services/api'
import { useAuth } from '../../context/AuthContext'

export default function BookRoom() {
  const { id } = useParams()
  const [room, setRoom] = useState(null)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [message, setMessage] = useState(null)
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => { fetchRoom() }, [])

  async function fetchRoom() {
    try {
      const resp = await api.get('/rooms')
      const r = resp.data.find(x => String(x.id) === String(id))
      setRoom(r)
    } catch (err) { console.error(err) }
  }

  async function submit(e) {
    e.preventDefault()
    if (new Date(checkIn) >= new Date(checkOut)) {
      setMessage('Check-out date must be after check-in date')
      return
    }
    try {
      await api.post('/bookings', { room_id: room.id, check_in: checkIn, check_out: checkOut })
      setMessage('Booking requested')
      navigate('/my-bookings')
    } catch (err) {
      setMessage(err.response?.data?.message || 'Booking failed')
    }
  }

  if (!user) return <div>Please login to book</div>
  if (!room) return <div>Loading...</div>

  return (
    <div className="col-md-6 offset-md-3">
      <h3>Book Room {room.room_number}</h3>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={submit}>
        <div className="mb-3">
          <label>Check-in</label>
          <input type="date" className="form-control" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
        </div>
        <div className="mb-3">
          <label>Check-out</label>
          <input type="date" className="form-control" value={checkOut} onChange={e => setCheckOut(e.target.value)} />
        </div>
        <button className="btn btn-primary">Request Booking</button>
      </form>
    </div>
  )
}
