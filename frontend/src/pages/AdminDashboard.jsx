import { useEffect, useState, useCallback } from 'react';
import {
  Users,
  PawPrint,
  ClipboardList,
  AlertTriangle,
  UserCheck,
  UserX,
  Trash2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';

const AdminDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [users, setUsers] = useState([]);
  const [allRecords, setAllRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('users');

  const fetchAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [overviewRes, usersRes, recordsRes] = await Promise.all([
        api.get('/admin/overview'),
        api.get('/admin/users'),
        api.get('/records?all=true&sort=-scheduledDate'),
      ]);
      setOverview(overviewRes.data.overview);
      setUsers(usersRes.data.users || []);
      setAllRecords(recordsRes.data.records || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load admin console.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdminData();
  }, [fetchAdminData]);

  const handleToggleUserStatus = async (u) => {
    try {
      const res = await api.patch(`/admin/users/${u._id}/status`);
      toast.success(res.data.message || 'User status updated.');
      fetchAdminData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update user status.');
    }
  };

  const handleDeleteRecord = async (rec) => {
    if (!window.confirm(`Admin delete: Remove "${rec.title}"?`)) return;
    try {
      await api.delete(`/records/${rec._id}`);
      toast.success('Record removed.');
      fetchAdminData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete record.');
    }
  };

  const stats = overview || {
    totalUsers: 0,
    totalPets: 0,
    totalRecords: 0,
    overdueRecords: 0,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Control Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Platform-wide monitoring of pet owners, registered pets, and health records.
          </p>
        </div>

        {loading ? (
          <div className="py-20 flex justify-center">
            <div className="h-10 w-10 rounded-full border-4 border-teal-600 border-t-transparent animate-spin" />
          </div>
        ) : (
          <>
            {/* Global KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">Pet Owners</span>
                  <div className="h-9 w-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                    <Users className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-3xl font-extrabold text-slate-900 mt-3">{stats.totalUsers}</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">Total Pets</span>
                  <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <PawPrint className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-3xl font-extrabold text-slate-900 mt-3">{stats.totalPets}</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">Total Health Logs</span>
                  <div className="h-9 w-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <ClipboardList className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-3xl font-extrabold text-slate-900 mt-3">
                  {stats.totalRecords}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">Overdue Alerts</span>
                  <div className="h-9 w-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-3xl font-extrabold text-rose-600 mt-3">
                  {stats.overdueRecords}
                </p>
              </div>
            </div>

            {/* Tab Switcher */}
            <div className="flex gap-2 border-b border-slate-200 pb-3">
              <button
                onClick={() => setActiveTab('users')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'users'
                    ? 'bg-teal-600 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                Registered Users ({users.length})
              </button>
              <button
                onClick={() => setActiveTab('records')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'records'
                    ? 'bg-teal-600 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                All Health Records ({allRecords.length})
              </button>
            </div>

            {activeTab === 'users' ? (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                        <th className="py-3.5 px-4">User</th>
                        <th className="py-3.5 px-4">Role</th>
                        <th className="py-3.5 px-4">Pets</th>
                        <th className="py-3.5 px-4">Records</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4 text-right">Account Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {users.map((u) => (
                        <tr key={u._id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4">
                            <p className="font-semibold text-slate-900">{u.name}</p>
                            <p className="text-xs text-slate-500">{u.email}</p>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 uppercase">
                              {u.role}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-700">
                            {u.petCount}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-700">
                            {u.recordCount}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                u.isActive
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-rose-50 text-rose-700 border border-rose-200'
                              }`}
                            >
                              {u.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            {u.role !== 'admin' ? (
                              <button
                                onClick={() => handleToggleUserStatus(u)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                                  u.isActive
                                    ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                }`}
                              >
                                {u.isActive ? (
                                  <>
                                    <UserX className="h-3.5 w-3.5" /> Deactivate
                                  </>
                                ) : (
                                  <>
                                    <UserCheck className="h-3.5 w-3.5" /> Activate
                                  </>
                                )}
                              </button>
                            ) : (
                              <span className="text-xs text-slate-400">Protected</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                        <th className="py-3.5 px-4">Record</th>
                        <th className="py-3.5 px-4">Pet</th>
                        <th className="py-3.5 px-4">Owner</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {allRecords.map((rec) => (
                        <tr key={rec._id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4">
                            <p className="font-semibold text-slate-900">{rec.title}</p>
                            <p className="text-xs text-slate-500">{rec.recordType}</p>
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">{rec.pet?.name || '—'}</td>
                          <td className="py-3.5 px-4 text-slate-600 text-xs">
                            {rec.owner?.name || '—'}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                              {rec.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => handleDeleteRecord(rec)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;