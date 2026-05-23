import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, doc, updateDoc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { db } from '../../utils/firebase';
import { Users, Search, MoreVertical, Shield, Ban, Pause, Trash2, CheckCircle } from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [openMenuId, setOpenMenuId] = useState(null);

  useEffect(() => {
    const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const usersArr = [];
      snapshot.forEach((docSnap) => {
        usersArr.push({ id: docSnap.id, ...docSnap.data() });
      });
      setUsers(usersArr);
    });
    return () => unsubscribe();
  }, []);

  const handleStatusChange = async (userId, newStatus) => {
    try {
      await updateDoc(doc(db, 'users', userId), { status: newStatus });
      setOpenMenuId(null);
    } catch (err) {
      console.error('Error updating user status:', err);
      alert('Failed to update user status.');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user record? This cannot be undone.')) return;
    try {
      await deleteDoc(doc(db, 'users', userId));
      setOpenMenuId(null);
    } catch (err) {
      console.error('Error deleting user:', err);
      alert('Failed to delete user record.');
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statusBadge = (status) => {
    const styles = {
      active: 'bg-emerald-50 text-emerald-600 border-emerald-200',
      suspended: 'bg-amber-50 text-amber-600 border-amber-200',
      banned: 'bg-red-50 text-red-600 border-red-200',
    };
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold uppercase tracking-wider border ${styles[status] || styles.active}`}>
        {status === 'active' && <CheckCircle size={12} />}
        {status === 'suspended' && <Pause size={12} />}
        {status === 'banned' && <Ban size={12} />}
        {status || 'active'}
      </span>
    );
  };

  const formatDate = (ts) => {
    if (!ts) return 'N/A';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Total Users</p>
          <p className="text-2xl font-extrabold text-gray-900">{users.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Active</p>
          <p className="text-2xl font-extrabold text-emerald-600">{users.filter(u => (u.status || 'active') === 'active').length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Banned / Suspended</p>
          <p className="text-2xl font-extrabold text-red-500">{users.filter(u => u.status === 'banned' || u.status === 'suspended').length}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder-gray-400"
        />
      </div>

      {/* User Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="px-5 py-3.5 text-[10px] font-bold uppercase tracking-widest text-gray-400">User</th>
                <th className="px-5 py-3.5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Role</th>
                <th className="px-5 py-3.5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-5 py-3.5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Joined</th>
                <th className="px-5 py-3.5 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-5 py-12 text-center">
                    <Users size={32} className="text-gray-200 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">No users found.</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => (
                  <tr key={u.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full gradient-primary text-white flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-sm shadow-primary/20">
                          {u.name?.charAt(0) || '?'}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">{u.name || 'Unknown'}</p>
                          <p className="text-xs text-gray-400 truncate">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs font-medium text-gray-600 bg-gray-50 px-2 py-1 rounded-md">{u.role || 'Student'}</span>
                    </td>
                    <td className="px-5 py-3.5">{statusBadge(u.status || 'active')}</td>
                    <td className="px-5 py-3.5 text-xs text-gray-500">{formatDate(u.createdAt)}</td>
                    <td className="px-5 py-3.5 text-right relative">
                      <button
                        onClick={() => setOpenMenuId(openMenuId === u.id ? null : u.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
                      >
                        <MoreVertical size={16} />
                      </button>
                      {openMenuId === u.id && (
                        <div className="absolute right-5 top-12 z-20 w-48 bg-white rounded-xl border border-gray-100 shadow-xl py-1.5 animate-in fade-in slide-in-from-top-1">
                          {(u.status || 'active') !== 'active' && (
                            <button onClick={() => handleStatusChange(u.id, 'active')} className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                              <CheckCircle size={14} className="text-emerald-500" /> Set Active
                            </button>
                          )}
                          {u.status !== 'suspended' && (
                            <button onClick={() => handleStatusChange(u.id, 'suspended')} className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                              <Pause size={14} className="text-amber-500" /> Suspend
                            </button>
                          )}
                          {u.status !== 'banned' && (
                            <button onClick={() => handleStatusChange(u.id, 'banned')} className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                              <Ban size={14} className="text-red-500" /> Ban
                            </button>
                          )}
                          <div className="my-1 border-t border-gray-100" />
                          <button onClick={() => handleDeleteUser(u.id)} className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                            <Trash2 size={14} /> Delete Record
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
