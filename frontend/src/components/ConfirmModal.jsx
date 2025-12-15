import React from 'react'

export default function ConfirmModal({ show, title = 'Confirm', message, onConfirm, onCancel, loading = false }){
  if (!show) return null
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 1060 }}>
      <div className="card" style={{ width: 400, margin: '10% auto', padding: 16 }}>
        <h5>{title}</h5>
        <p>{message}</p>
        <div className="text-end">
          <button className="btn btn-secondary me-2" onClick={onCancel} disabled={loading}>Close</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Processing...' : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  )
}
