import { useState } from 'react';
import { Link } from 'react-router-dom';

const INITIAL_APPOINTMENTS = [
  { id: 1, pet: 'Bruno', species: '🐕', owner: 'Rahul', vet: 'Dr. Ananya', clinic: 'Indiranagar Pet Care', date: '15 Dec 2026', time: '10:00 AM', reason: 'General Checkup', status: 'Confirmed', fee: '₹800' },
  { id: 2, pet: 'Lakshmi', species: '🐈', owner: 'Monisha', vet: 'Dr. Priya', clinic: 'Koramangala Vet Hub', date: '17 Dec 2026', time: '11:30 AM', reason: 'Health Checkup', status: 'Pending', fee: '₹650' },
  { id: 3, pet: 'Max', species: '🐕', owner: 'Arjun', vet: 'Dr. Ananya', clinic: 'Indiranagar Pet Care', date: '19 Dec 2026', time: '02:00 PM', reason: 'Dental Checkup', status: 'Confirmed', fee: '₹1,200' },
];

const PAGE_CSS = `
  .ph-app { min-height: 100vh; background: linear-gradient(135deg, #f1f5f9 0%, #ecfdf5 100%); font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #0f172a; display: flex; flex-direction: column; }
  @media (min-width: 860px) { .ph-app { flex-direction: row; } }
  .ph-side { background: linear-gradient(180deg, #090d16 0%, #111827 100%); color: #e2e8f0; padding: 22px 18px; display: flex; flex-direction: column; justify-content: space-between; gap: 20px; box-shadow: 4px 0 24px rgba(15,23,42,0.12); }
  @media (min-width: 860px) { .ph-side { width: 260px; flex-shrink: 0; position: sticky; top: 0; height: 100vh; } }
  .ph-logo { display: flex; align-items: center; gap: 10px; font-size: 20px; font-weight: 800; color: #fff; }
  .ph-logo-badge { width: 38px; height: 38px; border-radius: 11px; background: linear-gradient(135deg, #10b981, #0d9488); display: flex; align-items: center; justify-content: center; font-size: 19px; box-shadow: 0 4px 12px rgba(16,185,129,0.35); }
  .ph-sub { font-size: 11px; color: #94a3b8; margin-top: 4px; }
  .ph-nav { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 18px; }
  @media (min-width: 860px) { .ph-nav { flex-direction: column; } }
  .ph-link { text-decoration: none; color: #cbd5e1; padding: 10px 13px; border-radius: 11px; font-size: 13.5px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; transition: all 0.16s ease; }
  .ph-link:hover { background: rgba(255,255,255,0.08); color: #fff; }
  .ph-link.active { background: linear-gradient(90deg, #10b981, #0d9488); color: #fff; box-shadow: 0 4px 14px rgba(16,185,129,0.35); }
  .ph-new-tag { font-size: 10px; padding: 2px 7px; border-radius: 999px; background: rgba(255,255,255,0.16); color: #fff; }
  .ph-main { flex: 1; padding: 20px; }
  @media (min-width: 860px) { .ph-main { padding: 30px 36px; } }
  .ph-wrap { max-width: 1180px; margin: 0 auto; }
  .ph-hero { background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 24px 26px; box-shadow: 0 4px 20px rgba(15,23,42,0.04); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 22px; }
  .ph-tag { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; font-size: 12px; font-weight: 700; }
  .ph-h1 { margin: 8px 0 4px; font-size: 26px; font-weight: 800; letter-spacing: -0.02em; }
  .ph-p { margin: 0; font-size: 14px; color: #64748b; }
  .ph-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 16px; margin-bottom: 22px; }
  .ph-kpi { background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 18px 20px; box-shadow: 0 4px 14px rgba(15,23,42,0.03); display: flex; align-items: center; justify-content: space-between; }
  .ph-kpi-num { font-size: 28px; font-weight: 800; margin-top: 4px; }
  .ph-kpi-icon { width: 44px; height: 44px; border-radius: 13px; display: flex; align-items: center; justify-content: center; font-size: 20px; }
  .ph-form-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 20px; margin-bottom: 22px; box-shadow: 0 4px 14px rgba(15,23,42,0.03); }
  .ph-form-title { font-size: 14px; font-weight: 800; margin: 0 0 14px; color: #0f172a; }
  .ph-form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }
  .ph-input { width: 100%; box-sizing: border-box; padding: 10px 13px; border-radius: 11px; border: 1px solid #cbd5e1; font-size: 13.5px; background: #f8fafc; color: #0f172a; }
  .ph-input:focus { outline: none; border-color: #0d9488; background: #fff; box-shadow: 0 0 0 3px rgba(13,148,136,0.12); }
  .ph-btn { padding: 10px 18px; border-radius: 11px; border: none; background: linear-gradient(90deg, #059669, #0d9488); color: #fff; font-size: 13.5px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 12px rgba(13,148,136,0.28); }
  .ph-btn:hover { filter: brightness(1.06); }
  .ph-toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px; }
  .ph-tabs { display: flex; gap: 8px; flex-wrap: wrap; }
  .ph-tab { padding: 7px 14px; border-radius: 999px; border: 1px solid #cbd5e1; background: #fff; font-size: 12.5px; font-weight: 700; color: #475569; cursor: pointer; }
  .ph-tab.active { background: #0f172a; color: #fff; border-color: #0f172a; }
  .ph-panel { background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; overflow: hidden; box-shadow: 0 4px 18px rgba(15,23,42,0.04); }
  .ph-table-scroll { overflow-x: auto; }
  .ph-table { width: 100%; border-collapse: collapse; min-width: 760px; }
  .ph-table th { text-align: left; padding: 13px 18px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; background: #f8fafc; border-bottom: 1px solid #e2e8f0; }
  .ph-table td { padding: 14px 18px; font-size: 13.5px; border-bottom: 1px solid #f1f5f9; }
  .ph-table tr:hover td { background: #f8fafc; }
  .ph-status { padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; border: none; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }
  .ph-status.ok { background: #dcfce7; color: #166534; }
  .ph-status.wait { background: #fef3c7; color: #92400e; }
  .ph-del { background: #fee2e2; color: #b91c1c; border: none; border-radius: 8px; padding: 5px 10px; font-size: 12px; font-weight: 700; cursor: pointer; }
`;

export default function AppointmentsPage() {
  const [rows, setRows] = useState(INITIAL_APPOINTMENTS);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [pet, setPet] = useState('');
  const [owner, setOwner] = useState('Monisha');
  const [vet, setVet] = useState('Dr. Ananya');
  const [date, setDate] = useState('22 Dec 2026');
  const [time, setTime] = useState('10:30 AM');
  const [reason, setReason] = useState('');

  function addAppointment(e) {
    e.preventDefault();
    if (!pet.trim() || !reason.trim()) return;
    setRows([
      {
        id: Date.now(),
        pet: pet.trim(),
        species: '🐾',
        owner: owner.trim() || 'Monisha',
        vet: vet.trim() || 'Dr. Ananya',
        clinic: 'PawHealth Partner Clinic',
        date,
        time,
        reason: reason.trim(),
        status: 'Confirmed',
        fee: '₹750',
      },
      ...rows,
    ]);
    setPet('');
    setReason('');
  }

  function toggleStatus(id) {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: r.status === 'Confirmed' ? 'Pending' : 'Confirmed' } : r
      )
    );
  }

  function removeRow(id) {
    setRows((prev) => prev.filter((r) => r.id !== id));
  }

  const visibleRows = rows.filter((r) => {
    const matchesStatus = filter === 'All' || r.status === filter;
    const matchesSearch =
      r.pet.toLowerCase().includes(search.toLowerCase()) ||
      r.vet.toLowerCase().includes(search.toLowerCase()) ||
      r.reason.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="ph-app">
      <style>{PAGE_CSS}</style>

      <aside className="ph-side">
        <div>
          <div className="ph-logo">
            <div className="ph-logo-badge">🐾</div>
            <div>
              <div>PawHealth</div>
              <div className="ph-sub">Clinical Pet Care OS</div>
            </div>
          </div>

          <nav className="ph-nav">
            <Link to="/dashboard" className="ph-link"><span>📊 Dashboard</span></Link>
            <Link to="/pets" className="ph-link"><span>🐶 Pet Profiles</span></Link>
            <Link to="/records" className="ph-link"><span>🩺 Health Records</span></Link>
            <Link to="/appointments" className="ph-link active"><span>📅 Appointments</span></Link>
            <Link to="/vaccines" className="ph-link"><span>💉 Vaccinations</span></Link>
            <Link to="/medications" className="ph-link"><span>💊 Meds & Diet</span><span className="ph-new-tag">New</span></Link>
            <Link to="/clinics" className="ph-link"><span>🏥 Vet Clinics</span><span className="ph-new-tag">New</span></Link>
          </nav>
        </div>

        <div className="ph-sub">🟢 All 7 clinical modules active</div>
      </aside>

      <main className="ph-main">
        <div className="ph-wrap">
          <div className="ph-hero">
            <div>
              <span className="ph-tag">📅 Smart Veterinary Scheduler</span>
              <h1 className="ph-h1">Appointments & Consultations</h1>
              <p className="ph-p">Book new vet consultations, filter by status, and update visit confirmations live.</p>
            </div>
            <span className="ph-tag">🩺 Active Clinic Sync</span>
          </div>

          <div className="ph-kpis">
            <div className="ph-kpi">
              <div>
                <div className="ph-sub" style={{ fontWeight: 700, textTransform: 'uppercase' }}>Total Appointments</div>
                <div className="ph-kpi-num">{rows.length}</div>
              </div>
              <div className="ph-kpi-icon" style={{ background: '#e0f2fe' }}>📋</div>
            </div>
            <div className="ph-kpi">
              <div>
                <div className="ph-sub" style={{ fontWeight: 700, textTransform: 'uppercase' }}>Confirmed Visits</div>
                <div className="ph-kpi-num" style={{ color: '#15803d' }}>
                  {rows.filter((r) => r.status === 'Confirmed').length}
                </div>
              </div>
              <div className="ph-kpi-icon" style={{ background: '#dcfce7' }}>✅</div>
            </div>
            <div className="ph-kpi">
              <div>
                <div className="ph-sub" style={{ fontWeight: 700, textTransform: 'uppercase' }}>Pending Approval</div>
                <div className="ph-kpi-num" style={{ color: '#b45309' }}>
                  {rows.filter((r) => r.status === 'Pending').length}
                </div>
              </div>
              <div className="ph-kpi-icon" style={{ background: '#fef3c7' }}>⏳</div>
            </div>
          </div>

          <form onSubmit={addAppointment} className="ph-form-card">
            <h2 className="ph-form-title">➕ Book New Veterinary Appointment</h2>
            <div className="ph-form-grid">
              <input className="ph-input" placeholder="🐾 Pet Name (e.g., Bruno)" value={pet} onChange={(e) => setPet(e.target.value)} />
              <input className="ph-input" placeholder="👤 Owner Name" value={owner} onChange={(e) => setOwner(e.target.value)} />
              <input className="ph-input" placeholder="👨‍⚕️ Veterinarian" value={vet} onChange={(e) => setVet(e.target.value)} />
              <input className="ph-input" placeholder="🗓️ Date (e.g., 22 Dec 2026)" value={date} onChange={(e) => setDate(e.target.value)} />
              <input className="ph-input" placeholder="⏰ Time (e.g., 10:30 AM)" value={time} onChange={(e) => setTime(e.target.value)} />
              <input className="ph-input" placeholder="🩺 Reason for Visit" value={reason} onChange={(e) => setReason(e.target.value)} />
              <button type="submit" className="ph-btn">+ Schedule Visit</button>
            </div>
          </form>

          <div className="ph-toolbar">
            <div className="ph-tabs">
              {['All', 'Confirmed', 'Pending'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`ph-tab ${filter === tab ? 'active' : ''}`}
                >
                  {tab === 'All' ? `All (${rows.length})` : tab}
                </button>
              ))}
            </div>
            <input
              className="ph-input"
              style={{ maxWidth: 260 }}
              placeholder="🔍 Search pet, doctor, reason..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="ph-panel">
            <div className="ph-table-scroll">
              <table className="ph-table">
                <thead>
                  <tr>
                    <th>Pet Name</th>
                    <th>Owner</th>
                    <th>Veterinarian</th>
                    <th>Date & Time</th>
                    <th>Reason</th>
                    <th>Fee</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((item) => {
                    const isConfirmed = item.status === 'Confirmed';
                    return (
                      <tr key={item.id}>
                        <td><strong>{item.species} {item.pet}</strong></td>
                        <td>{item.owner}</td>
                        <td>👨‍⚕️ {item.vet}</td>
                        <td>📅 {item.date} • <span style={{ color: '#64748b' }}>{item.time}</span></td>
                        <td>{item.reason}</td>
                        <td><strong>{item.fee}</strong></td>
                        <td>
                          <button
                            type="button"
                            onClick={() => toggleStatus(item.id)}
                            className={`ph-status ${isConfirmed ? 'ok' : 'wait'}`}
                          >
                            <span>{isConfirmed ? '✅' : '⏳'}</span>
                            <span>{item.status}</span>
                          </button>
                        </td>
                        <td>
                          <button type="button" onClick={() => removeRow(item.id)} className="ph-del">
                            ✕
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}