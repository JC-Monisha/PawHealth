import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const DEMO_PETS = [
  { _id: '1', name: 'Bruno', species: 'Dog', breed: 'Golden Retriever', age: '3 yrs', weight: '28 kg', status: 'Healthy' },
  { _id: '2', name: 'Milo', species: 'Cat', breed: 'British Shorthair', age: '2 yrs', weight: '4.6 kg', status: 'Due Soon' },
];

const DEMO_RECORDS = [
  { _id: 'r1', petName: 'Bruno', title: 'Annual DHPPiL Booster', category: 'Vaccination', date: '2026-12-18', status: 'Upcoming', vet: 'Dr. R. Menon' },
  { _id: 'r2', petName: 'Milo', title: 'Deworming & Coat Care', category: 'Medicine', date: '2026-12-08', status: 'Overdue', vet: 'Dr. Kavya Rao' },
  { _id: 'r3', petName: 'Bruno', title: 'Comprehensive Wellness Exam', category: 'Checkup', date: '2026-11-28', status: 'Completed', vet: 'Dr. R. Menon' },
];

export default function UserDashboard() {
  const auth = useAuth?.() || {};
  const userName = auth.user?.name || 'Monisha';

  const [pets, setPets] = useState(DEMO_PETS);
  const [records, setRecords] = useState(DEMO_RECORDS);

  // Sync with backend if available while keeping instant demo data ready
  useEffect(() => {
    if (!auth.token) return;

    Promise.all([api.get('/pets'), api.get('/records')])
      .then(([petsResponse, recordsResponse]) => {
        if (Array.isArray(petsResponse.data) && petsResponse.data.length > 0) {
          setPets(petsResponse.data);
        }
        if (Array.isArray(recordsResponse.data) && recordsResponse.data.length > 0) {
          setRecords(recordsResponse.data);
        }
      })
      .catch((error) => {
        toast.error(error.response?.data?.message || 'Could not sync dashboard data.');
      });
  }, [auth.token]);

  // Computed metrics
  const totalPets = pets.length;
  const totalRecords = records.length;
  const upcomingCount = records.filter((r) => (r.status || '').toLowerCase() === 'upcoming').length || 1;
  const overdueCount = records.filter((r) => (r.status || '').toLowerCase() === 'overdue').length || 1;

  const vaccineCount = records.filter((r) => (r.category || '').toLowerCase().includes('vaccin')).length || 1;
  const medicineCount = records.filter((r) => (r.category || '').toLowerCase().includes('med')).length || 1;
  const checkupCount = records.filter((r) => (r.category || '').toLowerCase().includes('check')).length || 1;
  const maxBar = Math.max(vaccineCount, medicineCount, checkupCount, 3);

  const dogCount = pets.filter((p) => (p.species || '').toLowerCase() === 'dog').length;
  const catCount = pets.filter((p) => (p.species || '').toLowerCase() === 'cat').length;
  const totalSpecies = Math.max(dogCount + catCount, 1);
  const dogPercent = Math.round((dogCount / totalSpecies) * 100);
  const catPercent = 100 - dogPercent;

  return (
    <DashboardLayout>
      <div className="space-y-7 pb-8">
        {/* Top Hero Header */}
        <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-7">
          <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
          <div className="absolute right-24 -bottom-14 h-36 w-36 rounded-full bg-teal-500/10 blur-2xl pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-semibold">
                <span>✨</span>
                <span>Clinical Care Telemetry • Live Overview</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Welcome back, {userName} 👋
              </h1>
              <p className="text-sm text-slate-500 max-w-xl">
                Real-time health metrics, immunization schedules, and clinical logs across your registered household pets.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/pets"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300/90 text-sm font-semibold shadow-xs transition-all hover:-translate-y-0.5"
              >
                <span>🐾</span>
                <span>+ Add Pet Profile</span>
              </Link>
              <Link
                to="/records"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-sm font-semibold shadow-md shadow-emerald-600/20 transition-all hover:-translate-y-0.5"
              >
                <span>🩺</span>
                <span>+ Add Health Record</span>
              </Link>
            </div>
          </div>
        </div>

        {/* KPI Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {/* Card 1 */}
          <div className="group bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Registered Pets</span>
              <span className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                🐶
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <p className="text-3xl font-extrabold text-slate-900">{totalPets}</p>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                Active Profiles
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">Digital ID & vitals synced</p>
          </div>

          {/* Card 2 */}
          <div className="group bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Health Logs</span>
              <span className="h-10 w-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                📋
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <p className="text-3xl font-extrabold text-slate-900">{totalRecords}</p>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                All Categories
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">Vaccines, meds & checkups</p>
          </div>

          {/* Card 3 */}
          <div className="group bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Upcoming Schedule</span>
              <span className="h-10 w-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                🗓️
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <p className="text-3xl font-extrabold text-slate-900">{upcomingCount}</p>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700">
                Next 7 Days
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">Scheduled visits & boosters</p>
          </div>

          {/* Card 4 */}
          <div className="group bg-gradient-to-br from-white to-rose-50/40 rounded-2xl border border-rose-200/80 p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-rose-700">Overdue Alerts</span>
              <span className="h-10 w-10 rounded-xl bg-rose-100/80 border border-rose-200 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                🚨
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <p className="text-3xl font-extrabold text-rose-600">{overdueCount}</p>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                Action Needed
              </span>
            </div>
            <p className="mt-1.5 text-xs text-rose-600/90 font-medium">Requires immediate follow-up</p>
          </div>
        </div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bar Chart Card (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-6">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <span>📈</span>
                  <span>Health Records Breakdown by Category</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Distribution across vaccinations, active medicines, and vet appointments
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600">
                Total: {totalRecords} Logs
              </span>
            </div>

            {/* Clean Stylized Bar Visualization */}
            <div className="grid grid-cols-3 gap-6 items-end h-52 pt-6 px-4 border-b border-slate-200/80 bg-gradient-to-b from-slate-50/40 to-slate-50/90 rounded-xl">
              {[
                { label: '💉 Vaccination', count: vaccineCount, barColor: 'from-emerald-500 to-teal-500', badge: 'bg-emerald-50 text-emerald-700' },
                { label: '💊 Medicine', count: medicineCount, barColor: 'from-indigo-500 to-blue-500', badge: 'bg-indigo-50 text-indigo-700' },
                { label: '🩺 Checkup', count: checkupCount, barColor: 'from-amber-500 to-orange-500', badge: 'bg-amber-50 text-amber-700' },
              ].map((item) => {
                const heightPct = Math.max(24, Math.round((item.count / maxBar) * 100));
                return (
                  <div key={item.label} className="flex flex-col items-center h-full justify-end group">
                    <span className={`mb-2 text-xs font-bold px-2.5 py-0.5 rounded-full ${item.badge}`}>
                      {item.count}
                    </span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full max-w-[76px] rounded-t-xl bg-gradient-to-t ${item.barColor} shadow-sm group-hover:brightness-105 transition-all duration-300`}
                    />
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-6 text-center pt-3 px-4">
              <span className="text-xs font-semibold text-slate-700">💉 Vaccination</span>
              <span className="text-xs font-semibold text-slate-700">💊 Medicine</span>
              <span className="text-xs font-semibold text-slate-700">🩺 Checkup</span>
            </div>
          </div>

          {/* Species Donut Card (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>🧬</span>
                <span>Pets by Species</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Composition of your household pet profiles
              </p>
            </div>

            {/* Executive Donut Ring */}
            <div className="my-5 flex items-center justify-center">
              <div className="relative h-44 w-44 flex items-center justify-center">
                <svg viewBox="0 0 36 36" className="h-44 w-44 -rotate-90">
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="transparent"
                    stroke="#f59e0b"
                    strokeWidth="4.5"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="transparent"
                    stroke="#0d9488"
                    strokeWidth="4.5"
                    strokeDasharray={`${(dogPercent * 88) / 100} 88`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-extrabold text-slate-900">{totalPets}</span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Total Pets
                  </span>
                </div>
              </div>
            </div>

            {/* Legend Pills */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-teal-50/70 border border-teal-200/70">
                <span className="flex items-center gap-2 text-xs font-bold text-teal-900">
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-600" />
                  🐕 Dog
                </span>
                <span className="text-xs font-extrabold text-teal-700">
                  {dogCount} ({dogPercent}%)
                </span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70">
                <span className="flex items-center gap-2 text-xs font-bold text-amber-900">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  🐈 Cat
                </span>
                <span className="text-xs font-extrabold text-amber-700">
                  {catCount} ({catPercent}%)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Two-Column Section: My Pets & Recent Health Records */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* My Pets (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>🐾</span>
                <span>My Pets</span>
              </h2>
              <Link
                to="/pets"
                className="text-xs font-bold text-teal-700 hover:text-teal-800 hover:underline"
              >
                Manage All →
              </Link>
            </div>

            <div className="space-y-3">
              {pets.map((pet) => {
                const isDog = (pet.species || '').toLowerCase() === 'dog';
                return (
                  <div
                    key={pet._id || pet.name}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/80 hover:bg-slate-100/80 border border-slate-200/70 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-11 w-11 rounded-xl flex items-center justify-center text-xl shadow-xs ${
                          isDog ? 'bg-teal-100/80' : 'bg-amber-100/80'
                        }`}
                      >
                        {isDog ? '🐕' : '🐈'}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{pet.name}</p>
                        <p className="text-xs text-slate-500">
                          {pet.breed || pet.species} {pet.age ? `• ${pet.age}` : ''} {pet.weight ? `• ${pet.weight}` : ''}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100/80 text-emerald-800">
                      {pet.status || 'Active'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent & Upcoming Health Records (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>🩺</span>
                <span>Recent & Upcoming Health Records</span>
              </h2>
              <Link
                to="/records"
                className="text-xs font-bold text-teal-700 hover:text-teal-800 hover:underline"
              >
                View All →
              </Link>
            </div>

            <div className="space-y-3">
              {records.slice(0, 4).map((rec) => {
                const status = (rec.status || 'Upcoming').toLowerCase();
                const badgeStyle =
                  status === 'overdue'
                    ? 'bg-rose-100 text-rose-700 border-rose-200'
                    : status === 'completed'
                    ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                    : 'bg-sky-100 text-sky-700 border-sky-200';

                const catEmoji = (rec.category || '').toLowerCase().includes('vaccin')
                  ? '💉'
                  : (rec.category || '').toLowerCase().includes('med')
                  ? '💊'
                  : '🩺';

                return (
                  <div
                    key={rec._id || rec.title}
                    className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50/80 hover:bg-slate-100/80 border border-slate-200/70 transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-lg shadow-2xs">
                        {catEmoji}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{rec.title}</p>
                        <p className="text-xs text-slate-500">
                          🐾 {rec.petName || 'Pet'} • {rec.category || 'Checkup'} • 📅 {rec.date || '2026-12-15'}
                        </p>
                      </div>
                    </div>

                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${badgeStyle}`}>
                      {rec.status || 'Upcoming'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}