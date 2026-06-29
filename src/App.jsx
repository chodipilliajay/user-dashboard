import React, { useState, useMemo } from 'react';
import useUsers from './hooks/useUsers';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterPopup from './components/FilterPopup';
import UserTable from './components/UserTable';
import Pagination from './components/Pagination';
import UserForm from './components/UserForm';
import ConfirmDelete from './components/ConfirmDelete';
import './styles/global.css';
import './App.css';

export default function App() {
  const { users, loading, error, addUser, editUser, removeUser } = useUsers();

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [showFilter, setShowFilter] = useState(false);
  const [sortField, setSortField] = useState('firstName');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSort = (field) => {
    if (sortField === field) setSortOrder((o) => (o === 'asc' ? 'desc' : 'asc'));
    else { setSortField(field); setSortOrder('asc'); }
  };

  const processedUsers = useMemo(() => {
    let result = users;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (u) =>
          u.firstName.toLowerCase().includes(q) ||
          u.lastName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      );
    }

    if (filters.firstName) result = result.filter((u) => u.firstName.toLowerCase().includes(filters.firstName.toLowerCase()));
    if (filters.lastName) result = result.filter((u) => u.lastName.toLowerCase().includes(filters.lastName.toLowerCase()));
    if (filters.email) result = result.filter((u) => u.email.toLowerCase().includes(filters.email.toLowerCase()));
    if (filters.department) result = result.filter((u) => u.department === filters.department);

    result = [...result].sort((a, b) => {
      const va = (a[sortField] || '').toString().toLowerCase();
      const vb = (b[sortField] || '').toString().toLowerCase();
      return sortOrder === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
    });

    return result;
  }, [users, searchQuery, filters, sortField, sortOrder]);

  const visibleUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedUsers.slice(start, start + pageSize);
  }, [processedUsers, currentPage, pageSize]);

  const handleAddSubmit = async (data) => {
    setFormLoading(true);
    const res = await addUser(data);
    setFormLoading(false);
    if (res.success) { setShowForm(false); showToast('User added successfully!'); }
    else showToast(res.error, 'error');
  };

  const handleEditSubmit = async (data) => {
    setFormLoading(true);
    const res = await editUser(editingUser.id, data);
    setFormLoading(false);
    if (res.success) { setEditingUser(null); setShowForm(false); showToast('User updated successfully!'); }
    else showToast(res.error, 'error');
  };

  const handleDeleteConfirm = async () => {
    setFormLoading(true);
    const res = await removeUser(deletingUser.id);
    setFormLoading(false);
    if (res.success) { setDeletingUser(null); showToast('User deleted.'); }
    else showToast(res.error, 'error');
  };

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="app">
      <Header onAddUser={() => { setEditingUser(null); setShowForm(true); }} />

      <main className="main">
        {error && <div className="alert alert-error">{error}</div>}

        {/* Toolbar */}
        <div className="toolbar">
          <SearchBar value={searchQuery} onChange={(v) => { setSearchQuery(v); setCurrentPage(1); }} />
          <div className="toolbar-right">
            <button
              className={`btn btn-ghost filter-btn ${activeFiltersCount ? 'active' : ''}`}
              onClick={() => setShowFilter(true)}
            >
              ⚙ Filters {activeFiltersCount > 0 && <span className="filter-count">{activeFiltersCount}</span>}
            </button>
            <span className="total-count">{processedUsers.length} user{processedUsers.length !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading users…</p>
          </div>
        ) : (
          <>
            <UserTable
              users={visibleUsers}
              sortField={sortField}
              sortOrder={sortOrder}
              onSort={handleSort}
              onEdit={(u) => { setEditingUser(u); setShowForm(true); }}
              onDelete={(u) => setDeletingUser(u)}
            />
            {processedUsers.length > 0 && (
              <Pagination
                currentPage={currentPage}
                pageSize={pageSize}
                totalItems={processedUsers.length}
                onPageChange={setCurrentPage}
                onPageSizeChange={setPageSize}
              />
            )}
          </>
        )}
      </main>

      {/* Modals */}
      {showFilter && (
        <FilterPopup
          filters={filters}
          onApply={(f) => { setFilters(f); setCurrentPage(1); }}
          onClose={() => setShowFilter(false)}
        />
      )}

      {showForm && (
        <UserForm
          user={editingUser}
          onSubmit={editingUser ? handleEditSubmit : handleAddSubmit}
          onClose={() => { setShowForm(false); setEditingUser(null); }}
          loading={formLoading}
        />
      )}

      {deletingUser && (
        <ConfirmDelete
          user={deletingUser}
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeletingUser(null)}
          loading={formLoading}
        />
      )}

      {/* Toast */}
      {toast && <div className={`toast toast-${toast.type}`}>{toast.msg}</div>}
    </div>
  );
}
