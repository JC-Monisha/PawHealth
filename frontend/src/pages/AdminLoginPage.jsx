import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const AdminLoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const { login, seedDemo } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await login({ ...form, expectedRole: 'admin' });
      toast.success(res.message || 'Admin authenticated!');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Admin login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoAdmin = async () => {
    try {
      await seedDemo();
      setForm({ email: 'admin@pawhealth.io', password: 'AdminPassword123' });
      toast.success('Demo admin credentials filled!');
    } catch {
      setForm({ email: 'admin@pawhealth.io', password: 'AdminPassword123' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-2.5 justify-center">
          <div className="h-10 w-10 rounded-xl bg-teal-500 flex items-center justify-center text-slate-950 shadow-sm">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <span className="text-2xl font-bold text-white">
            Paw<span className="text-teal-400">Health</span> Admin
          </span>
        </Link>
        <h2 className="mt-6 text-2xl font-extrabold text-white">
          Veterinary & Platform Admin Portal
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Restricted access for system administrators & clinic supervisors
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-slate-800 py-8 px-6 shadow-xl border border-slate-700 rounded-2xl sm:px-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="admin@pawhealth.io"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-sm font-bold transition shadow-sm disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Authenticating...' : 'Access Admin Dashboard'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-5 pt-5 border-t border-slate-700">
            <button
              type="button"
              onClick={fillDemoAdmin}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-950 text-teal-400 text-xs font-semibold transition border border-slate-700 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              One-Click Demo Admin Credentials
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
            <Link to="/" className="hover:text-white">
              &larr; Back to Home
            </Link>
            <Link to="/login" className="text-teal-400 hover:underline">
              Pet Owner Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;