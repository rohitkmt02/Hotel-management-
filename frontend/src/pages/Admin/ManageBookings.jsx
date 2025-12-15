import React, { useEffect, useState } from 'react'
import api from '../../services/api'
import Notification from '../../components/mui/Notification'
import ConfirmModal from '../../components/ConfirmModal'

export default function ManageBookings() {
  const [bookings, setBookings] = useState([])
  const [toast, setToast] = useState({ show: false, message: '', variant: 'info' })
  const [confirm, setConfirm] = useState({ show: false, id: null, action: null })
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

  function promptApprove(id) {
    setConfirm({ show: true, id, action: 'approve' })
  }

  function promptCancel(id) {
    setConfirm({ show: true, id, action: 'cancel' })
  }

  async function runConfirm() {
    const { id, action } = confirm
    if (!id || !action) return
    setLoadingAction(true)
    try {
      if (action === 'approve') {
        // Use the pay endpoint to simulate manual payment confirmation by admin
        await api.post(`/bookings/${id}/pay`)
      }
      if (action === 'cancel') await api.put(`/bookings/${id}/cancel`)

      setToast({ show: true, message: `${action === 'approve' ? 'Confirmed' : 'Cancelled'} booking ${id}`, variant: 'success' })

      // Optimistic update or re-fetch
      await fetchBookings()
    } catch (err) {
      console.error(err)
      setToast({ show: true, message: 'Action failed', variant: 'danger' })
    } finally {
      setLoadingAction(false)
      setConfirm({ show: false, id: null, action: null })
    }
  }

  return (
    <div>
      <h3>Manage Bookings</h3>
      <Notification open={toast.show} onClose={() => setToast({ ...toast, show: false })} message={toast.message} severity={toast.variant === 'success' ? 'success' : toast.variant === 'danger' ? 'error' : 'info'} />
      <ConfirmModal show={confirm.show} title="Confirm Action" message={`Are you sure you want to ${confirm.action} booking ${confirm.id}?`} onConfirm={runConfirm} onCancel={() => setConfirm({ show: false, id: null, action: null })} loading={loadingAction} />

      <table className="table">
        <thead><tr><th>#</th><th>User</th><th>Room</th><th>Check-in</th><th>Check-out</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.user_id}</td>
              <td>{b.room_id}</td>
              <td>{b.check_in}</td>
              <td>{b.check_out}</td>
              <td>{b.status}</td>
              <td>
                {b.status === 'Pending' && <button className="btn btn-sm btn-success me-2" onClick={() => promptApprove(b.id)} disabled={loadingAction}>Approve</button>}
                {b.status !== 'Cancelled' && <button className="btn btn-sm btn-danger" onClick={() => promptCancel(b.id)} disabled={loadingAction}>Cancel</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
