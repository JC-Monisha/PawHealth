import { useState } from 'react';
import { Link } from 'react-router-dom';

const INITIAL_MEDS = [
  { id: 1, pet: 'Bruno', icon: '🐕', item: 'Heartgard Plus Chewable', dosage: '1 Tablet • Monthly', time: '08:00 AM', diet: 'High-Protein Grain-Free Kibble (320g)', taken: true },
  { id: 2, pet: 'Lakshmi', icon: '🐈', item: 'Omega-3 Coat & Skin Drops', dosage: '2 ml • Twice Daily', time: '09:00 AM & 08:00 PM', diet: 'Salmon & Taurine Wet Pouch (140g)', taken: false },
  { id: 3, pet: 'Max', icon: '🐕', item: 'Joint Support Glucosamine', dosage: '1 Scoop • Morning', time: '08:30 AM', diet: 'Senior Mobility Formula (280g)', taken: true },
];

export default function MedicationsPage() {
  const [meds, setMeds] = useState(INITIAL_MEDS);
  const [pet, setPet] = useState('');
  const [item, setItem] = useState('');
  const [dosage, setDosage] = useState('');
  const [diet, setDiet] = useState('');

  function addMed(e) {
    e.preventDefault();
    if (!pet.trim() || !item.trim()) return;
    setMeds([
      {
        id: Date.now(),
        pet: pet.trim(),
        icon: '🐾',
        item: item.trim(),
        dosage: dosage.trim() || '1 Dose • Daily',
        time: '09:00 AM',
        diet: diet.trim() || 'Balanced Vet Nutrition Plan',
        taken: false,
      },
      ...meds,
    ]);
    setPet('');
    setItem('');
    setDosage('');
    setDiet('');
  }

  function toggleTaken(id) {
    setMeds((prev) => prev.map((m) => (m.id === id ? { ...m, taken: !m.taken } : m)));
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f1f5f9 0%, #eef2ff 100%)', fontFamily: 'system-ui, -apple-system, sans-serif', display: 'flex', flexWrap: 'wrap' }}>
      <aside style={{ width: 260, background: 'linear-gradient(180deg, #090d16 0%, #111827 100%)', color: '#e2e8f0', padding: '22px 18px', boxSizing: 'border-box' }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>🐾 PawHealth</div>
        <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 18 }}>Clinical Pet Care OS</div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Link to="/dashboard" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>📊 Dashboard</Link>
          <Link to="/pets" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>🐶 Pet Profiles</Link>
          <Link to="/records" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>🩺 Health Records</Link>
          <Link to="/appointments" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>📅 Appointments</Link>
          <Link to="/vaccines" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>💉 Vaccinations</Link>
          <Link to="/medications" style={{ background: 'linear-gradient(90deg, #10b981, #0d9488)', color: '#fff', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 700 }}>💊 Meds & Diet</Link>
          <Link to="/clinics" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>🏥 Vet Clinics</Link>
        </nav>
      </aside>

      <main style={{ flex: 1, padding: '28px 34px', minWidth: 300 }}>
        <div style={{ maxWidth: 1140, margin: '0 auto' }}>
          <div style={{ background: '#fff', borderRadius: 20, padding: 24, border: '1px solid #e2e8f0', marginBottom: 22 }}>
            <span style={{ background: '#eef2ff', color: '#4338ca', padding: '4px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700 }}>💊 Daily Medication & Nutrition Planner</span>
            <h1 style={{ margin: '8px 0 4px', fontSize: 26, fontWeight: 800 }}>Medications & Diet Schedule</h1>
            <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>Track daily prescriptions, supplement dosages, and customized meal plans for each pet.</p>
          </div>

          <form onSubmit={addMed} style={{ background: '#fff', borderRadius: 18, padding: 18, border: '1px solid #e2e8f0', marginBottom: 22, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
            <input placeholder="🐾 Pet Name" value={pet} onChange={(e) => setPet(e.target.value)} style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1' }} />
            <input placeholder="💊 Medicine / Supplement" value={item} onChange={(e) => setItem(e.target.value)} style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1' }} />
            <input placeholder="⏱️ Dosage (e.g., 1 Tab Daily)" value={dosage} onChange={(e) => setDosage(e.target.value)} style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1' }} />
            <input placeholder="🥣 Meal Plan" value={diet} onChange={(e) => setDiet(e.target.value)} style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1' }} />
            <button type="submit" style={{ background: 'linear-gradient(90deg, #059669, #0d9488)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, padding: '10px 16px', cursor: 'pointer' }}>+ Add Prescription</button>
          </form>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
            {meds.map((m) => (
              <div key={m.id} style={{ background: '#fff', borderRadius: 18, padding: 20, border: '1px solid #e2e8f0', boxShadow: '0 4px 14px rgba(15,23,42,0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <strong style={{ fontSize: 16 }}>{m.icon} {m.pet}</strong>
                    <span style={{ padding: '4px 11px', borderRadius: 999, fontSize: 12, fontWeight: 700, background: m.taken ? '#dcfce7' : '#fef3c7', color: m.taken ? '#166534' : '#92400e' }}>
                      {m.taken ? '✅ Dose Given' : '⏳ Due Today'}
                    </span>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>💊 {m.item}</div>
                  <div style={{ fontSize: 13, color: '#475569', marginBottom: 4 }}>📋 <strong>Dosage:</strong> {m.dosage} ({m.time})</div>
                  <div style={{ fontSize: 13, color: '#475569' }}>🥣 <strong>Diet:</strong> {m.diet}</div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleTaken(m.id)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: 700, fontSize: 12.5, cursor: 'pointer' }}
                >
                  {m.taken ? '↩ Undo Dose' : '✔ Mark Today’s Dose Given'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}