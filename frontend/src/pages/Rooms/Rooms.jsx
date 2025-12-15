import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

export default function Rooms() {
  const [rooms, setRooms] = useState([])

  useEffect(() => { fetchRooms() }, [])

  async function fetchRooms() {
    const resp = await api.get('/rooms')
    setRooms(resp.data)
  }

  return (
    <div>
      <h3>Rooms</h3>
      <div className="row">
        {rooms.map(r => (
          <div className="col-md-4" key={r.id}>
            <div className="card mb-3">
              {r.image_url && <img src={r.image_url} className="card-img-top" alt="Room" style={{ height: '200px', objectFit: 'cover' }} />}
              <div className="card-body">
                <h5 className="card-title">Room {r.room_number} - {r.room_type}</h5>
                <p className="card-text">Price: ${r.price}</p>
                <p className="card-text">Status: {r.status}</p>
                <Link to={`/rooms/book/${r.id}`} className="btn btn-primary">Book</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
