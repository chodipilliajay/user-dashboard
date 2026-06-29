import React from 'react';
import { PAGE_SIZE_OPTIONS } from '../utils/constants';
import '../styles/Pagination.css';

export default function Pagination({ currentPage, pageSize, totalItems, onPageChange, onPageSizeChange }) {
  const totalPages = Math.ceil(totalItems / pageSize);
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return (
    <div className="pagination">
      <div className="pagination-info">
        Showing <strong>{start}–{end}</strong> of <strong>{totalItems}</strong> users
      </div>
      <div className="pagination-controls">
        <button disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)} className="page-btn">‹</button>
        {pages.map((p, i) =>
          p === '...'
            ? <span key={i} className="page-ellipsis">…</span>
            : <button
                key={p}
                className={`page-btn ${currentPage === p ? 'active' : ''}`}
                onClick={() => onPageChange(p)}
              >{p}</button>
        )}
        <button disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)} className="page-btn">›</button>
      </div>
      <div className="pagination-size">
        Rows per page:
        <select value={pageSize} onChange={(e) => { onPageSizeChange(Number(e.target.value)); onPageChange(1); }}>
          {PAGE_SIZE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
    </div>
  );
}
