import { useState } from 'react';
import { Link } from 'react-router-dom';

const CLINICS = [
  {
    id: 1,
    name: 'Indiranagar 24/7 Pet Trauma & Care',
    area: 'Indiranagar, Bengaluru',
    doctor: 'Dr. Ananya Sharma',
    phone: '+91 98450 11223',
    rating: '4.9 ★',
    emergency: true,
    specialty: 'Emergency Surgery & Diagnostics',
  },
  {
    id: 2,
    name: 'Koramangala Companion Vet Clinic',
    area: 'Koramangala 4th Block',
    doctor: 'Dr. Priya Nair',
    phone: '+91 98450 44556',
    rating: '4.8 ★',
    emergency: false,
    specialty: 'Immunization, Dental & Dermatology',
  },
  {
    id: 3,
    name: 'Hebbal Advanced Veterinary Hospital',
    area: 'Hebbal Kempapura',
    doctor: 'Dr. Vikram Rao',
    phone: '+91 98450 77889',
    rating: '4.9 ★',
    emergency: true,
    specialty: '24/7 ICU, Ultrasound & Orthopedics',
  },
  {
    id: 4,
    name: 'Whitefield Paws & Whiskers Wellness',
    area: 'Whitefield Main Road',
    doctor: 'Dr. Meera Iyer',
    phone: '+91 98450 99001',
    rating: '4.7 ★',
    emergency: false,
    specialty: 'Preventive Care & Nutrition',
  },
];

export default function ClinicsPage() {
  const [onlyEmergency, setOnlyEmergency] = useState(false);
  const [bookedId, setBookedId] = useState(null);

  const visibleClinics = onlyEmergency
    ? CLINICS.filter((clinic) => clinic.emergency)
    : CLINICS;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f1f5f9 0%, #ecfdf5 100%)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        display: 'flex',
        flexWrap: 'wrap',
      }}
    >
      <aside
        style={{
          width: 260,
          background: 'linear-gradient(180deg, #090d16 0%, #111827 100%)',
          color: '#e2e8f0',
          padding: '22px 18px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>🐾 PawHealth</div>
        <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 18 }}>
          Clinical Pet Care OS
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Link to="/dashboard" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>
            📊 Dashboard
          </Link>
          <Link to="/pets" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>
            🐶 Pet Profiles
          </Link>
          <Link to="/records" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>
            🩺 Health Records
          </Link>
          <Link to="/appointments" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>
            📅 Appointments
          </Link>
          <Link to="/vaccines" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>
            💉 Vaccinations
          </Link>
          <Link to="/medications" style={{ color: '#cbd5e1', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>
            💊 Meds & Diet
          </Link>
          <Link to="/clinics" style={{ background: 'linear-gradient(90deg, #10b981, #0d9488)', color: '#fff', textDecoration: 'none', padding: '10px 13px', borderRadius: 10, fontSize: 13.5, fontWeight: 700 }}>
            🏥 Vet Clinics
          </Link>
        </nav>
      </aside>

      <main style={{ flex: 1, padding: '28px 34px', minWidth: 300 }}>
        <div style={{ maxWidth: 1140, margin: '0 auto' }}>
          <div
            style={{
              background: '#fff',
              borderRadius: 20,
              padding: 24,
              border: '1px solid #e2e8f0',
              marginBottom: 22,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div>
              <span
                style={{
                  background: '#fef2f2',
                  color: '#b91c1c',
                  padding: '4px 12px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                🚑 Verified Partner Network & 24/7 Emergency
              </span>
              <h1 style={{ margin: '8px 0 4px', fontSize: 26, fontWeight: 800 }}>
                Vet Clinics & Emergency Care
              </h1>
              <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>
                Locate nearby veterinary specialists, emergency trauma centers, and instant helpline numbers.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOnlyEmergency((prev) => !prev)}
              style={{
                padding: '10px 16px',
                borderRadius: 12,
                border: '1px solid #fca5a5',
                background: onlyEmergency ? '#dc2626' : '#fef2f2',
                color: onlyEmergency ? '#fff' : '#b91c1c',
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {onlyEmergency ? '🚨 Showing 24/7 Emergency Only' : '🚨 Filter 24/7 Emergency'}
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 18,
            }}
          >
            {visibleClinics.map((clinic) => (
              <div
                key={clinic.id}
                style={{
                  background: '#fff',
                  borderRadius: 18,
                  padding: 22,
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 16px rgba(15,23,42,0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 16,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: 11.5,
                        fontWeight: 700,
                        background: clinic.emergency ? '#fee2e2' : '#ecfdf5',
                        color: clinic.emergency ? '#b91c1c' : '#047857',
                      }}
                    >
                      {clinic.emergency ? '🚨 24/7 Emergency' : '🏥 General Clinic'}
                    </span>
                    <span style={{ fontWeight: 800, fontSize: 13, color: '#d97706' }}>
                      {clinic.rating}
                    </span>
                  </div>

                  <h3 style={{ margin: '0 0 6px', fontSize: 17, fontWeight: 800, color: '#0f172a' }}>
                    {clinic.name}
                  </h3>
                  <p style={{ margin: '0 0 10px', fontSize: 13, color: '#64748b' }}>
                    📍 {clinic.area}
                  </p>

                  <div style={{ fontSize: 13, color: '#334155', lineHeight: 1.7 }}>
                    <div>👨‍⚕️ <strong>Lead Vet:</strong> {clinic.doctor}</div>
                    <div>🩺 <strong>Focus:</strong> {clinic.specialty}</div>
                    <div>📞 <strong>Helpline:</strong> {clinic.phone}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setBookedId(clinic.id)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 11,
                    border: 'none',
                    background:
                      bookedId === clinic.id
                        ? '#16a34a'
                        : 'linear-gradient(90deg, #059669, #0d9488)',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  {bookedId === clinic.id
                    ? '✅ Priority Callback Requested'
                    : '📞 Request Priority Vet Call'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}