import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import UserDashboard from './pages/UserDashboard';
import PetsPage from './pages/PetsPage';
import RecordsPage from './pages/RecordsPage';
import AppointmentsPage from "./pages/AppointmentsPage";
import VaccinesPage from "./pages/VaccinesPage";
import MedicationsPage from './pages/MedicationsPage';
import ClinicsPage from './pages/ClinicsPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/pets" element={<PetsPage />} />
          <Route path="/records" element={<RecordsPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/vaccines" element={<VaccinesPage />} />
          <Route path="/medications" element={<MedicationsPage />} />
          <Route path="/clinics" element={<ClinicsPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}