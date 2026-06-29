import { useState, useEffect } from 'react';
import { getUsers, createUser, updateUser, deleteUser } from '../api/userService';
import { mapApiUser, generateId } from '../utils/helpers';

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then((res) => {
        setUsers(res.data.map(mapApiUser));
        setError(null);
      })
      .catch(() => setError('Failed to load users. Please check your connection.'))
      .finally(() => setLoading(false));
  }, []);

  const addUser = async (userData) => {
    try {
      const res = await createUser(userData);
      const newUser = { ...userData, id: res.data.id || generateId() };
      setUsers((prev) => [newUser, ...prev]);
      return { success: true };
    } catch {
      return { success: false, error: 'Failed to add user.' };
    }
  };

  const editUser = async (id, userData) => {
    try {
      await updateUser(id, userData);
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...userData, id } : u)));
      return { success: true };
    } catch {
      return { success: false, error: 'Failed to update user.' };
    }
  };

  const removeUser = async (id) => {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      return { success: true };
    } catch {
      return { success: false, error: 'Failed to delete user.' };
    }
  };

  return { users, loading, error, addUser, editUser, removeUser };
}
