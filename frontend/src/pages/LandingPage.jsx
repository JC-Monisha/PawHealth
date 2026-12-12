import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HeartPulse,
  ShieldCheck,
  Syringe,
  Pill,
  CalendarClock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Stethoscope,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { isAuthenticated, user, seedDemo } = useAuth();
  const [seeding, setSeeding] = useState(false);
  const navigate = useNavigate();

  const handleLoadDemo = async () => {
    setSeeding(true);
    try {
      const res = await seedDemo();
      toast.success(res.message || 'Demo data loaded! Ready to log in.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not seed demo data.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-sm">
              <HeartPulse className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Paw<span className="text-teal-600">Health</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-teal-600 transition">
              Features
            </a>
            <a href="#workflow" className="hover:text-teal-600 transition">
              How It Works
            </a>
            <Link to="/admin/login" className="hover:text-teal-600 transition">
              Admin Portal
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to={user?.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition shadow-sm"
              >
                Open Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold">
                <Sparkles className="h-3.5 w-3.5" />
                Smart Pet Health & Veterinary Record Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Complete medical records for every{' '}
                <span className="text-teal-600">pet you love.</span>
              </h1>

              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                Replace scattered paper cards with a centralized health dashboard. Track pet
                profiles, vaccination due dates, daily medicine schedules, and vet visits with
                real-time analytics.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition shadow-md shadow-teal-600/20"
                >
                  Create Free Account
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={handleLoadDemo}
                  disabled={seeding}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-800 font-semibold hover:bg-slate-50 transition disabled:opacity-60 cursor-pointer"
                >
                  <Stethoscope className="h-4 w-4 text-teal-600" />
                  {seeding ? 'Loading Expo Demo...' : 'Load Expo Demo Data'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-sm text-slate-500">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" /> Role-Based Access
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" /> Live Health Analytics
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" /> Overdue Vaccine Alerts
                </span>
              </div>
            </div>

            {/* Preview Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                      Active Pet Health Passport
                    </p>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                      Bruno • Golden Retriever
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Up to Date
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">Age</p>
                    <p className="text-base font-bold text-slate-900 mt-0.5">3 Yrs</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">Weight</p>
                    <p className="text-base font-bold text-slate-900 mt-0.5">29.5 kg</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">Microchip</p>
                    <p className="text-base font-bold text-slate-900 mt-0.5">Verified</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-teal-50/70 border border-teal-100">
                    <div className="flex items-center gap-3">
                      <Syringe className="h-5 w-5 text-teal-600" />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          Rabies & DHPP Booster
                        </p>
                        <p className="text-xs text-slate-500">Next booster due in 15 days</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-teal-700">Completed</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-amber-50/70 border border-amber-100">
                    <div className="flex items-center gap-3">
                      <Pill className="h-5 w-5 text-amber-600" />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          Heartworm Chewable
                        </p>
                        <p className="text-xs text-slate-500">Monthly dosage • Active</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-amber-700">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900">
              Built for Pet Parents & Veterinary Clinics
            </h2>
            <p className="text-slate-600 mt-3">
              Everything needed to maintain accurate medical histories and preventive care schedules.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: HeartPulse,
                title: 'Digital Pet Profiles',
                desc: 'Store breed, weight, age, microchip ID, and allergy notes in one organized profile.',
              },
              {
                icon: Syringe,
                title: 'Vaccination Tracker',
                desc: 'Log completed immunizations and monitor upcoming or overdue booster dates.',
              },
              {
                icon: Pill,
                title: 'Medicine Schedules',
                desc: 'Keep track of active prescriptions, dosages, and recurring preventive treatments.',
              },
              {
                icon: CalendarClock,
                title: 'Vet Appointments',
                desc: 'Schedule checkups, record clinic details, and review past consultation notes.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-teal-300 transition"
              >
                <div className="h-11 w-11 rounded-xl bg-teal-600/10 text-teal-600 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow & Admin CTA */}
      <section id="workflow" className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-teal-400 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4" />
              Separate Role-Based Portals
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold">
              Demonstrating User & Admin Workflows
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Pet owners manage their own pets and health records, while administrators audit
              platform-wide records, user accounts, and overdue health alerts.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/login"
              className="px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold transition"
            >
              Pet Owner Login
            </Link>
            <Link
              to="/admin/login"
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-semibold transition"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;