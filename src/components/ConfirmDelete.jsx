import React from 'react';
import '../styles/ConfirmDelete.css';

export default function ConfirmDelete({ user, onConfirm, onClose, loading }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon">🗑️</div>
        <h3>Delete User</h3>
        <p>
          Are you sure you want to delete <strong>{user.firstName} {user.lastName}</strong>?
          <br /><span className="confirm-sub">This action cannot be undone.</span>
        </p>
        <div className="confirm-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Deleting…' : 'Delete User'}
          </button>
        </div>
      </div>
    </div>
  );
}
