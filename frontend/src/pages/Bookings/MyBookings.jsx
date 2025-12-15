import React, { useEffect, useState } from 'react'
import api from '../../services/api'
import Notification from '../../components/mui/Notification'
import ConfirmModal from '../../components/ConfirmModal'

export default function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [toast, setToast] = useState({ show: false, message: '', variant: 'info' })
  const [confirm, setConfirm] = useState({ show: false, id: null })
  const [loadingAction, setLoadingAction] = useState(false)

  useEffect(() => { fetchBookings() }, [])

  async function fetchBookings() {
    try {
      const resp = await api.get('/bookings')
      setBookings(resp.data)
    } catch (err) {
      setToast({ show: true, message: 'Failed to load bookings', variant: 'danger' })
    }
  }

  function promptCancel(id) {
    setConfirm({ show: true, id })
  }

  async function runCancel() {
    const { id } = confirm
    if (!id) return
    setLoadingAction(true)
    try {
      await api.put(`/bookings/${id}/cancel`)
      setToast({ show: true, message: `Cancelled booking ${id}`, variant: 'success' })
      fetchBookings()
    } catch (err) {
      setToast({ show: true, message: 'Cancel failed', variant: 'danger' })
    } finally {
      setLoadingAction(false)
      setConfirm({ show: false, id: null })
    }
  }

  function renderStatus(status) {
    let color = 'secondary'
    if (status === 'Confirmed') color = 'success'
    if (status === 'Pending') color = 'warning'
    if (status === 'Cancelled') color = 'danger'
    return <span className={`badge bg-${color}`}>{status}</span>
  }

  return (
    <div>
      <h3>My Bookings</h3>
      <Notification open={toast.show} onClose={() => setToast({ ...toast, show: false })} message={toast.message} severity={toast.variant === 'success' ? 'success' : toast.variant === 'danger' ? 'error' : 'info'} />
      <ConfirmModal show={confirm.show} title="Cancel Booking" message={`Are you sure you want to cancel booking ${confirm.id}?`} onConfirm={runCancel} onCancel={() => setConfirm({ show: false, id: null })} loading={loadingAction} />

      <table className="table">
        <thead><tr><th>#</th><th>Room</th><th>Check-in</th><th>Check-out</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.room_id}</td>
              <td>{b.check_in}</td>
              <td>{b.check_out}</td>
              <td>{renderStatus(b.status)}</td>
              <td>
                {b.status !== 'Cancelled' && <button className="btn btn-sm btn-danger" onClick={() => promptCancel(b.id)} disabled={loadingAction}>Cancel</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
