import React from 'react'

export default function Toast({ show, message, onClose, variant = 'info' }){
  if (!show) return null
  const bg = variant === 'success' ? 'bg-success' : variant === 'danger' ? 'bg-danger' : 'bg-info'
  return (
    <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 1050 }}>
      <div className={`toast ${bg} text-white`} role="alert" style={{ display: 'block', minWidth: 200 }}>
        <div className="toast-body">
          {message}
          <button type="button" className="btn-close btn-close-white float-end" aria-label="Close" onClick={onClose}></button>
        </div>
      </div>
    </div>
  )
}
