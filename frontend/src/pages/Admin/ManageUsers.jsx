import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => { fetchUsers(); }, []);

  async function fetchUsers() {
    const resp = await api.get('/users');
    setUsers(resp.data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/users/${editingId}`, form);
        setMessage('User updated');
      } else {
        await api.post('/users', form);
        setMessage('User created');
      }
      setForm({ name: '', email: '', password: '', role: 'customer' });
      setEditingId(null);
      fetchUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error');
    }
  }

  function handleEdit(user) {
    setForm({ name: user.name, email: user.email, password: '', role: user.role });
    setEditingId(user.id);
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete user?')) return;
    await api.delete(`/users/${id}`);
    fetchUsers();
  }

  return (
    <div>
      <h3>Manage Users</h3>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit} className="mb-4">
        <input required placeholder="Name" value={form.name} onChange={e=>setForm({ ...form, name: e.target.value })} />
        <input required placeholder="Email" value={form.email} onChange={e=>setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({ ...form, password: e.target.value })} />
        <select value={form.role} onChange={e=>setForm({ ...form, role: e.target.value })}>
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={()=>{ setEditingId(null); setForm({ name: '', email: '', password: '', role: 'customer' }); }}>Cancel</button>}
      </form>
      <table className="table">
        <thead>
          <tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button onClick={()=>handleEdit(u)}>Edit</button>
                <button onClick={()=>handleDelete(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
