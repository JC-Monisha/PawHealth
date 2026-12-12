import { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { label: 'Dashboard', emoji: '📊', path: '/dashboard', badge: 'Live' },
  { label: 'Pet Profiles', emoji: '🐾', path: '/pets' },
  { label: 'Health Records', emoji: '🩺', path: '/records' },
  { label: 'Appointments', emoji: '📅', path: '/appointments' },
  { label: 'Vaccinations', emoji: '💉', path: '/vaccines' },
  { label: 'Meds & Diet', emoji: '💊', path: '/medications', badge: 'New' },
  { label: 'Vet Clinics', emoji: '🏥', path: '/clinics', badge: 'New' },
];

export default function DashboardLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const auth = useAuth?.() || {};
  const user = auth.user || {
    name: 'Monisha',
    email: 'monisha@pawhealth.io',
    role: 'Lead Caregiver',
  };
  const logout = auth.logout || (() => {});

  function handleLogout() {
    logout();
    navigate('/dashboard');
  }

  const currentNav = NAV_ITEMS.find((n) => location.pathname.startsWith(n.path));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-emerald-50/40 text-slate-900 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between bg-slate-950 text-white px-4 py-3.5 shadow-md sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <span className="text-xl">🩺</span>
          <div>
            <span className="font-bold tracking-tight text-base text-white">PawHealth</span>
            <span className="ml-2 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              Pro
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold border border-slate-700 transition"
        >
          {menuOpen ? '✕ Close' : '☰ Menu'}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          menuOpen ? 'block' : 'hidden'
        } md:flex md:flex-col md:w-72 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-200 border-r border-slate-800/80 p-5 justify-between shadow-xl shrink-0`}
      >
        <div className="space-y-6">
          {/* Brand Block */}
          <div className="hidden md:flex items-center justify-between px-2 pt-1">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-xl shadow-lg shadow-emerald-500/25">
                🐾
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-extrabold tracking-tight text-white">PawHealth</h1>
                  <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    OS
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Clinical Pet Telemetry</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="px-3 mb-2.5 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              Workspace
            </p>
            <nav className="space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25 font-semibold'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-3">
                        <span className="text-base transition-transform duration-150 group-hover:scale-110">
                          {item.emoji}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : item.badge === 'New'
                              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/25'
                              : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Quick Status Card */}
          <div className="rounded-2xl bg-slate-800/60 border border-slate-700/70 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">System Status</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Synced
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Active module:{' '}
              <span className="text-slate-200 font-semibold">
                {currentNav ? `${currentNav.emoji} ${currentNav.label}` : 'Overview'}
              </span>
            </p>
          </div>
        </div>

        {/* User Footer */}
        <div className="pt-4 mt-6 border-t border-slate-800 space-y-3">
          <div className="flex items-center gap-3 px-2 py-1.5 rounded-xl bg-slate-900/90">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 font-extrabold flex items-center justify-center text-sm shadow">
              {(user.name || 'M').charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white truncate">{user.name}</p>
              <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition cursor-pointer"
          >
            <span>🚪</span>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}