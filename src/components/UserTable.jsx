import React from 'react';
import '../styles/UserTable.css';

const DEPT_COLORS = {
  IT: '#6366f1', Engineering: '#0ea5e9', Sales: '#f59e0b',
  Marketing: '#ec4899', HR: '#10b981', Finance: '#8b5cf6', Operations: '#ef4444',
};

export default function UserTable({ users, sortField, sortOrder, onSort, onEdit, onDelete }) {
  const headers = [
    { key: 'id', label: 'ID' },
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'email', label: 'Email' },
    { key: 'department', label: 'Department' },
  ];

  const SortArrow = ({ field }) => {
    if (sortField !== field) return <span className="sort-arrow inactive">↕</span>;
    return <span className="sort-arrow active">{sortOrder === 'asc' ? '↑' : '↓'}</span>;
  };

  if (users.length === 0) {
    return (
      <div className="table-empty">
        <div className="empty-icon">👤</div>
        <p>No users found</p>
        <span>Try adjusting your search or filters</span>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h.key} onClick={() => onSort(h.key)} className="sortable-th">
                {h.label} <SortArrow field={h.key} />
              </th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="user-row">
              <td><span className="id-badge">#{user.id}</span></td>
              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td><a href={`mailto:${user.email}`} className="email-link">{user.email}</a></td>
              <td>
                <span
                  className="dept-badge"
                  style={{ background: (DEPT_COLORS[user.department] || '#64748b') + '22', color: DEPT_COLORS[user.department] || '#64748b' }}
                >
                  {user.department}
                </span>
              </td>
              <td>
                <div className="action-btns">
                  <button className="btn-edit" onClick={() => onEdit(user)}>Edit</button>
                  <button className="btn-delete" onClick={() => onDelete(user)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
