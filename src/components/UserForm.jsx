import React, { useState, useEffect } from 'react';
import { validateForm } from '../utils/validators';
import { DEPARTMENTS } from '../utils/constants';
import '../styles/UserForm.css';

const EMPTY = { firstName: '', lastName: '', email: '', department: '' };

export default function UserForm({ user, onSubmit, onClose, loading }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(user ? { firstName: user.firstName, lastName: user.lastName, email: user.email, department: user.department } : EMPTY);
    setErrors({});
  }, [user]);

  const set = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleSubmit = () => {
    const errs = validateForm(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{user ? 'Edit User' : 'Add New User'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label>First Name <span className="req">*</span></label>
            <input
              className={errors.firstName ? 'error' : ''}
              value={form.firstName}
              onChange={(e) => set('firstName', e.target.value)}
              placeholder="John"
            />
            {errors.firstName && <span className="error-msg">{errors.firstName}</span>}
          </div>
          <div className="form-group">
            <label>Last Name <span className="req">*</span></label>
            <input
              className={errors.lastName ? 'error' : ''}
              value={form.lastName}
              onChange={(e) => set('lastName', e.target.value)}
              placeholder="Doe"
            />
            {errors.lastName && <span className="error-msg">{errors.lastName}</span>}
          </div>
          <div className="form-group">
            <label>Email <span className="req">*</span></label>
            <input
              className={errors.email ? 'error' : ''}
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              placeholder="john@example.com"
              type="email"
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label>Department <span className="req">*</span></label>
            <select
              className={errors.department ? 'error' : ''}
              value={form.department}
              onChange={(e) => set('department', e.target.value)}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.department && <span className="error-msg">{errors.department}</span>}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving…' : user ? 'Save Changes' : 'Add User'}
          </button>
        </div>
      </div>
    </div>
  );
}
