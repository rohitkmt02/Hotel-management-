import React, { useState, useEffect } from 'react'
import api from '../../services/api'

export default function ManageRooms() {
  const [rooms, setRooms] = useState([])
  const [properties, setProperties] = useState([])
  const [form, setForm] = useState({ room_number: '', room_type: '', price: '', property_id: '' })
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchRooms()
    fetchProperties()
  }, [])

  useEffect(() => {
    if (properties.length > 0 && !form.property_id) {
      setForm(prev => ({ ...prev, property_id: properties[0].id }))
    }
  }, [properties])

  async function fetchRooms() {
    const resp = await api.get('/rooms')
    setRooms(resp.data)
  }

  async function fetchProperties() {
    try {
      const resp = await api.get('/properties/all')
      setProperties(resp.data)
    } catch (e) { console.error(e) }
  }

  async function submit(e) {
    e.preventDefault()
    // Ensure property_id is set if not already
    const payload = { ...form }
    if (!payload.property_id && properties.length > 0) {
      payload.property_id = properties[0].id
    }

    if (editingId) {
      await api.put(`/rooms/${editingId}`, payload)
      setEditingId(null)
    } else {
      await api.post('/rooms', payload)
    }
    // Reset form but keep the default property_id
    setForm({ room_number: '', room_type: '', price: '', property_id: properties.length > 0 ? properties[0].id : '' })
    fetchRooms()
  }

  function startEdit(room) {
    setEditingId(room.id)
    setForm({ room_number: room.room_number, room_type: room.room_type, price: room.price, property_id: room.property_id })
  }

  function cancelEdit() {
    setEditingId(null)
    setForm({ room_number: '', room_type: '', price: '', property_id: properties.length > 0 ? properties[0].id : '' })
  }

  async function remove(id) {
    if (!window.confirm('Are you sure?')) return
    await api.delete(`/rooms/${id}`)
    fetchRooms()
  }

  return (
    <div>
      <h3>Manage Rooms</h3>
      <form onSubmit={submit} className="mb-3 row g-2">
        {/* Hidden property ID, defaults to first property */}
        <div className="col-md-3"><input value={form.room_number} onChange={e => setForm({ ...form, room_number: e.target.value })} placeholder="Room #" className="form-control" required /></div>
        <div className="col-md-3"><input value={form.room_type} onChange={e => setForm({ ...form, room_type: e.target.value })} placeholder="Type" className="form-control" required /></div>
        <div className="col-md-3"><input value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="Price" className="form-control" required /></div>
        <div className="col-md-3">
          <button className={`btn ${editingId ? 'btn-success' : 'btn-primary'}`}>{editingId ? 'Update Room' : 'Add Room'}</button>
          {editingId && <button type="button" className="btn btn-secondary ms-2" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>

      <table className="table">
        <thead><tr><th>Number</th><th>Type</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {rooms.map((r, index) => (
            <tr key={r.id}>
              <td>{r.room_number}</td>
              <td>{r.room_type}</td>
              <td>{r.price}</td>
              <td>{r.status}</td>
              <td>
                <button className="btn btn-sm btn-info me-2" onClick={() => startEdit(r)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => remove(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
