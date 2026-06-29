import React from 'react';
import '../styles/Header.css';

export default function Header({ onAddUser }) {
  return (
    <header className="header">
      <div className="header-brand">
        <div className="header-logo">UM</div>
        <div>
          <h1 className="header-title">User Management</h1>
          <p className="header-sub">Admin Dashboard</p>
        </div>
      </div>
      <button className="btn btn-primary" onClick={onAddUser}>
        <span>+</span> Add User
      </button>
    </header>
  );
}
