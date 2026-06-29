import React, { useState } from 'react';
import { DEPARTMENTS } from '../utils/constants';
import '../styles/FilterPopup.css';

export default function FilterPopup({ filters, onApply, onClose }) {
  const [local, setLocal] = useState(filters);

  const set = (key, val) => setLocal((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="filter-overlay" onClick={onClose}>
      <div className="filter-popup" onClick={(e) => e.stopPropagation()}>
        <div className="filter-header">
          <h3>Filter Users</h3>
          <button className="filter-close" onClick={onClose}>✕</button>
        </div>
        <div className="filter-body">
          <label>First Name</label>
          <input value={local.firstName || ''} onChange={(e) => set('firstName', e.target.value)} placeholder="e.g. John" />

          <label>Last Name</label>
          <input value={local.lastName || ''} onChange={(e) => set('lastName', e.target.value)} placeholder="e.g. Doe" />

          <label>Email</label>
          <input value={local.email || ''} onChange={(e) => set('email', e.target.value)} placeholder="e.g. john@example.com" />

          <label>Department</label>
          <select value={local.department || ''} onChange={(e) => set('department', e.target.value)}>
            <option value="">All Departments</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="filter-footer">
          <button className="btn btn-ghost" onClick={() => { setLocal({}); onApply({}); onClose(); }}>Clear</button>
          <button className="btn btn-primary" onClick={() => { onApply(local); onClose(); }}>Apply Filters</button>
        </div>
      </div>
    </div>
  );
}
