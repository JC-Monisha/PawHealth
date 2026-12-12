import { useState } from 'react';
import { Link } from 'react-router-dom';

const INITIAL_VACCINES = [
  { id: 1, pet: 'Bruno', species: '🐕', vaccine: 'Rabies', batch: 'RB-2026-901', lastDate: '10 Nov 2026', nextDate: '10 Nov 2027', status: 'Completed' },
  { id: 2, pet: 'Lakshmi', vaccine: 'FMD Vaccine', species: '🐈', batch: 'FM-2026-442', lastDate: '15 Dec 2026', nextDate: '15 Jun 2027', status: 'Due' },
  { id: 3, pet: 'Max', species: '🐕', vaccine: 'DHPP', batch: 'DH-2026-318', lastDate: '20 Oct 2026', nextDate: '20 Oct 2027', status: 'Completed' },
  { id: 4, pet: 'Lakshmi', species: '🐈', vaccine: 'HS Vaccine', batch: 'HS-2026-775', lastDate: '01 Dec 2026', nextDate: '01 Dec 2027', status: 'Completed' },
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
  .ph-progress-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 18px 22px; margin-bottom: 22px; box-shadow: 0 4px 14px rgba(15,23,42,0.03); }
  .ph-bar-bg { width: 100%; height: 11px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin-top: 10px; }
  .ph-bar-fill { height: 100%; background: linear-gradient(90deg, #10b981, #0d9488); border-radius: 999px; transition: width 0.3s ease; }
  .ph-form-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 20px; margin-bottom: 22px; box-shadow: 0 4px 14px rgba(15,23,42,0.03); }
  .ph-form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; }
  .ph-input { width: 100%; box-sizing: border-box; padding: 10px 13px; border-radius: 11px; border: 1px solid #cbd5e1; font-size: 13.5px; background: #f8fafc; color: #0f172a; }
  .ph-input:focus { outline: none; border-color: #0d9488; background: #fff; }
  .ph-btn { padding: 10px 18px; border-radius: 11px; border: none; background: linear-gradient(90deg, #059669, #0d9488); color: #fff; font-size: 13.5px; font-weight: 700; cursor: pointer; }
  .ph-panel { background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; overflow: hidden; box-shadow: 0 4px 18px rgba(15,23,42,0.04); }
  .ph-table-scroll { overflow-x: auto; }
  .ph-table { width: 100%; border-collapse: collapse; min-width: 720px; }
  .ph-table th { text-align: left; padding: 13px 18px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; background: #f8fafc; border-bottom: 1px solid #e2e8f0; }
  .ph-table td { padding: 14px 18px; font-size: 13.5px; border-bottom: 1px solid #f1f5f9; }
  .ph-table tr:hover td { background: #f8fafc; }
  .ph-status { padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; border: none; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }
  .ph-status.ok { background: #dcfce7; color: #166534; }
  .ph-status.due { background: #fef3c7; color: #92400e; }
`;

export default function VaccinesPage() {
  const [rows, setRows] = useState(INITIAL_VACCINES);
  const [pet, setPet] = useState('');
  const [vaccine, setVaccine] = useState('');
  const [lastDate, setLastDate] = useState('12 Dec 2026');
  const [nextDate, setNextDate] = useState('12 Dec 2027');

  const completed = rows.filter((r) => r.status === 'Completed').length;
  const due = rows.filter((r) => r.status === 'Due').length;
  const coveragePct = rows.length ? Math.round((completed / rows.length) * 100) : 0;

  function addVaccine(e) {
    e.preventDefault();
    if (!pet.trim() || !vaccine.trim()) return;
    setRows([
      {
        id: Date.now(),
        pet: pet.trim(),
        species: '🐾',
        vaccine: vaccine.trim(),
        batch: `VX-2026-${Math.floor(100 + Math.random() * 900)}`,
        lastDate,
        nextDate,
        status: 'Completed',
      },
      ...rows,
    ]);
    setPet('');
    setVaccine('');
  }

  function toggleStatus(id) {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: r.status === 'Completed' ? 'Due' : 'Completed' } : r
      )
    );
  }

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
            <Link to="/appointments" className="ph-link"><span>📅 Appointments</span></Link>
            <Link to="/vaccines" className="ph-link active"><span>💉 Vaccinations</span></Link>
            <Link to="/medications" className="ph-link"><span>💊 Meds & Diet</span><span className="ph-new-tag">New</span></Link>
            <Link to="/clinics" className="ph-link"><span>🏥 Vet Clinics</span><span className="ph-new-tag">New</span></Link>
          </nav>
        </div>

        <div className="ph-sub">🛡️ Immunization Registry Synced</div>
      </aside>

      <main className="ph-main">
        <div className="ph-wrap">
          <div className="ph-hero">
            <div>
              <span className="ph-tag">💉 Immunization Registry</span>
              <h1 className="ph-h1">Vaccination Management</h1>
              <p className="ph-p">Track vaccination records, batch certificates, and upcoming booster schedules.</p>
            </div>
            <span className="ph-tag">🛡️ {coveragePct}% Herd Immunity</span>
          </div>

          <div className="ph-kpis">
            <div className="ph-kpi">
              <div>
                <div className="ph-sub" style={{ fontWeight: 700, textTransform: 'uppercase' }}>Total Vaccination Records</div>
                <div className="ph-kpi-num">{rows.length}</div>
              </div>
              <div className="ph-kpi-icon" style={{ background: '#e0f2fe' }}>💉</div>
            </div>
            <div className="ph-kpi">
              <div>
                <div className="ph-sub" style={{ fontWeight: 700, textTransform: 'uppercase' }}>Completed Doses</div>
                <div className="ph-kpi-num" style={{ color: '#15803d' }}>{completed}</div>
              </div>
              <div className="ph-kpi-icon" style={{ background: '#dcfce7' }}>✅</div>
            </div>
            <div className="ph-kpi">
              <div>
                <div className="ph-sub" style={{ fontWeight: 700, textTransform: 'uppercase' }}>Vaccines Due</div>
                <div className="ph-kpi-num" style={{ color: '#b45309' }}>{due}</div>
              </div>
              <div className="ph-kpi-icon" style={{ background: '#fef3c7' }}>⏰</div>
            </div>
          </div>

          <div className="ph-progress-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 700 }}>
              <span>🛡️ Household Immunization Coverage</span>
              <span style={{ color: '#047857' }}>{completed} of {rows.length} Doses Up-to-Date ({coveragePct}%)</span>
            </div>
            <div className="ph-bar-bg">
              <div className="ph-bar-fill" style={{ width: `${coveragePct}%` }} />
            </div>
          </div>

          <form onSubmit={addVaccine} className="ph-form-card">
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 12 }}>➕ Log New Vaccination Dose</div>
            <div className="ph-form-grid">
              <input className="ph-input" placeholder="🐾 Pet Name" value={pet} onChange={(e) => setPet(e.target.value)} />
              <input className="ph-input" placeholder="💉 Vaccine Name (e.g., Rabies)" value={vaccine} onChange={(e) => setVaccine(e.target.value)} />
              <input className="ph-input" placeholder="📅 Last Date" value={lastDate} onChange={(e) => setLastDate(e.target.value)} />
              <input className="ph-input" placeholder="📆 Next Due Date" value={nextDate} onChange={(e) => setNextDate(e.target.value)} />
              <button type="submit" className="ph-btn">+ Add Record</button>
            </div>
          </form>

          <div className="ph-panel">
            <div className="ph-table-scroll">
              <table className="ph-table">
                <thead>
                  <tr>
                    <th>Pet Name</th>
                    <th>Vaccine Name</th>
                    <th>Batch ID</th>
                    <th>Last Vaccination</th>
                    <th>Next Vaccination</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((item) => {
                    const isDone = item.status === 'Completed';
                    return (
                      <tr key={item.id}>
                        <td><strong>{item.species} {item.pet}</strong></td>
                        <td>💊 {item.vaccine}</td>
                        <td><code style={{ background: '#f1f5f9', padding: '3px 8px', borderRadius: 6 }}>{item.batch}</code></td>
                        <td>{item.lastDate}</td>
                        <td>{item.nextDate}</td>
                        <td>
                          <button
                            type="button"
                            onClick={() => toggleStatus(item.id)}
                            className={`ph-status ${isDone ? 'ok' : 'due'}`}
                          >
                            <span>{isDone ? '✅' : '⏰'}</span>
                            <span>{item.status}</span>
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