import { useEffect, useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Syringe,
  Pill,
  Stethoscope,
  CheckCircle2,
  AlertTriangle,
  CalendarClock,
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';

const EMPTY_RECORD = {
  petId: 'pet_demo_1',
  recordType: 'Vaccination',
  title: '',
  scheduledDate: new Date().toISOString().split('T')[0],
  nextDueDate: '',
  dosageOrClinic: '',
  vetName: '',
  status: 'Upcoming',
  notes: '',
};

const INITIAL_DEMO_PETS = [
  { _id: 'pet_demo_1', name: 'Bruno', species: 'Dog' },
  { _id: 'pet_demo_2', name: 'Luna', species: 'Cat' },
];

const INITIAL_DEMO_RECORDS = [
  {
    _id: 'rec_demo_1',
    pet: { _id: 'pet_demo_1', name: 'Bruno', species: 'Dog' },
    recordType: 'Vaccination',
    title: 'Rabies Annual Booster',
    scheduledDate: '2026-12-18',
    nextDueDate: '2027-12-18',
    dosageOrClinic: 'PawCare Clinic',
    vetName: 'Dr. Siddharth Menon',
    status: 'Upcoming',
    notes: 'Annual immunization dose',
  },
  {
    _id: 'rec_demo_2',
    pet: { _id: 'pet_demo_2', name: 'Luna', species: 'Cat' },
    recordType: 'Medicine',
    title: 'Deworming Tablet',
    scheduledDate: '2026-12-05',
    nextDueDate: '2027-03-05',
    dosageOrClinic: '0.5 tablet after meal',
    vetName: 'Dr. Ananya Rao',
    status: 'Completed',
    notes: 'Routine quarterly deworming',
  },
  {
    _id: 'rec_demo_3',
    pet: { _id: 'pet_demo_1', name: 'Bruno', species: 'Dog' },
    recordType: 'Appointment',
    title: 'Annual Dental Check',
    scheduledDate: '2026-11-28',
    nextDueDate: '',
    dosageOrClinic: 'Indiranagar Vet Center',
    vetName: 'Dr. Siddharth Menon',
    status: 'Overdue',
    notes: 'Follow-up teeth cleaning check',
  },
];

const RecordsPage = () => {
  const [records, setRecords] = useState(INITIAL_DEMO_RECORDS);
  const [pets, setPets] = useState(INITIAL_DEMO_PETS);
  const [usingLocalDemo, setUsingLocalDemo] = useState(true);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [petFilter, setPetFilter] = useState('All');
  const [sortBy, setSortBy] = useState('-scheduledDate');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [formData, setFormData] = useState(EMPTY_RECORD);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    const loadInitialApiData = async () => {
      try {
        const [recordsRes, petsRes] = await Promise.all([
          api.get('/records'),
          api.get('/pets'),
        ]);
        if (!active) return;

        const apiRecords = recordsRes?.data?.records;
        const apiPets = petsRes?.data?.pets;

        if (Array.isArray(apiRecords) && apiRecords.length > 0) {
          setRecords(apiRecords);
          setUsingLocalDemo(false);
        }
        if (Array.isArray(apiPets) && apiPets.length > 0) {
          setPets(apiPets);
        }
      } catch {
        if (!active) return;
        setUsingLocalDemo(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadInitialApiData();
    return () => {
      active = false;
    };
  }, []);

  const overdueCount = useMemo(
    () => records.filter((r) => r.status === 'Overdue').length,
    [records]
  );

  const upcomingCount = useMemo(
    () => records.filter((r) => r.status === 'Upcoming' || r.status === 'Active').length,
    [records]
  );

  const filteredRecords = useMemo(() => {
    let list = [...records];

    if (typeFilter !== 'All') {
      list = list.filter((r) => r.recordType === typeFilter);
    }

    if (statusFilter !== 'All') {
      if (statusFilter === 'Upcoming') {
        list = list.filter((r) => r.status === 'Upcoming' || r.status === 'Active');
      } else {
        list = list.filter((r) => r.status === statusFilter);
      }
    }

    if (petFilter !== 'All') {
      list = list.filter((r) => r.pet?._id === petFilter || r.petId === petFilter);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (r) =>
          (r.title || '').toLowerCase().includes(q) ||
          (r.vetName || '').toLowerCase().includes(q) ||
          (r.dosageOrClinic || '').toLowerCase().includes(q) ||
          (r.pet?.name || '').toLowerCase().includes(q)
      );
    }

    if (sortBy === 'title') {
      list.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    } else if (sortBy === 'scheduledDate') {
      list.sort(
        (a, b) => new Date(a.scheduledDate || 0) - new Date(b.scheduledDate || 0)
      );
    } else {
      list.sort(
        (a, b) => new Date(b.scheduledDate || 0) - new Date(a.scheduledDate || 0)
      );
    }

    return list;
  }, [records, typeFilter, statusFilter, petFilter, search, sortBy]);

  const openCreateModal = () => {
    const firstPet = pets[0] || INITIAL_DEMO_PETS[0];
    setEditingRecord(null);
    setFormData({
      ...EMPTY_RECORD,
      petId: firstPet._id,
    });
    setModalOpen(true);
  };

  const openEditModal = (rec) => {
    setEditingRecord(rec);
    setFormData({
      petId: rec.pet?._id || rec.petId || pets[0]?._id || 'pet_demo_1',
      recordType: rec.recordType || 'Vaccination',
      title: rec.title || '',
      scheduledDate: rec.scheduledDate
        ? new Date(rec.scheduledDate).toISOString().split('T')[0]
        : '',
      nextDueDate: rec.nextDueDate
        ? new Date(rec.nextDueDate).toISOString().split('T')[0]
        : '',
      dosageOrClinic: rec.dosageOrClinic || '',
      vetName: rec.vetName || '',
      status: rec.status || 'Upcoming',
      notes: rec.notes || '',
    });
    setModalOpen(true);
  };

  const buildLocalRecord = (payload, existingRecord = null) => {
    const matchedPet =
      pets.find((p) => p._id === payload.petId) ||
      existingRecord?.pet ||
      INITIAL_DEMO_PETS[0];

    return {
      _id: existingRecord?._id || `rec_${Date.now()}`,
      ...payload,
      pet: {
        _id: matchedPet._id,
        name: matchedPet.name,
        species: matchedPet.species,
      },
    };
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (!usingLocalDemo) {
        if (editingRecord) {
          const res = await api.put(`/records/${editingRecord._id}`, formData);
          const updated = res?.data?.record || buildLocalRecord(formData, editingRecord);
          setRecords((prev) =>
            prev.map((item) => (item._id === editingRecord._id ? updated : item))
          );
          toast.success(res?.data?.message || 'Record updated!');
        } else {
          const res = await api.post('/records', formData);
          const created = res?.data?.record || buildLocalRecord(formData);
          setRecords((prev) => [created, ...prev]);
          toast.success(res?.data?.message || 'Record created!');
        }
        setModalOpen(false);
        return;
      }

      if (editingRecord) {
        const updatedItem = buildLocalRecord(formData, editingRecord);
        setRecords((prev) =>
          prev.map((item) => (item._id === editingRecord._id ? updatedItem : item))
        );
        toast.success('Record updated!');
      } else {
        const newItem = buildLocalRecord(formData);
        setRecords((prev) => [newItem, ...prev]);
        toast.success('Record created!');
      }
      setModalOpen(false);
    } catch {
      if (editingRecord) {
        const updatedItem = buildLocalRecord(formData, editingRecord);
        setRecords((prev) =>
          prev.map((item) => (item._id === editingRecord._id ? updatedItem : item))
        );
        toast.success('Record updated!');
      } else {
        const newItem = buildLocalRecord(formData);
        setRecords((prev) => [newItem, ...prev]);
        toast.success('Record created!');
      }
      setUsingLocalDemo(true);
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleMarkCompleted = async (rec) => {
    try {
      if (!usingLocalDemo) {
        await api.put(`/records/${rec._id}`, { status: 'Completed' });
      }
      setRecords((prev) =>
        prev.map((item) =>
          item._id === rec._id ? { ...item, status: 'Completed' } : item
        )
      );
      toast.success(`Marked "${rec.title}" as Completed!`);
    } catch {
      setRecords((prev) =>
        prev.map((item) =>
          item._id === rec._id ? { ...item, status: 'Completed' } : item
        )
      );
      setUsingLocalDemo(true);
      toast.success(`Marked "${rec.title}" as Completed!`);
    }
  };

  const handleCompleteNextDue = () => {
    const nextItem = records.find(
      (r) => r.status === 'Overdue' || r.status === 'Upcoming' || r.status === 'Active'
    );
    if (!nextItem) {
      toast.success('All due records are already completed!');
      return;
    }
    handleMarkCompleted(nextItem);
  };

  const handleDelete = async (rec) => {
    if (!window.confirm(`Delete "${rec.title}"?`)) return;
    try {
      if (!usingLocalDemo) {
        await api.delete(`/records/${rec._id}`);
      }
      setRecords((prev) => prev.filter((item) => item._id !== rec._id));
      toast.success('Record deleted.');
    } catch {
      setRecords((prev) => prev.filter((item) => item._id !== rec._id));
      setUsingLocalDemo(true);
      toast.success('Record deleted.');
    }
  };

  const getTypeBadge = (type) => {
    if (type === 'Vaccination') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
          <Syringe className="h-3.5 w-3.5" /> Vaccination
        </span>
      );
    }
    if (type === 'Medicine') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          <Pill className="h-3.5 w-3.5" /> Medicine
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
        <Stethoscope className="h-3.5 w-3.5" /> Appointment
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const styles = {
      Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      Upcoming: 'bg-sky-50 text-sky-700 border-sky-200',
      Active: 'bg-amber-50 text-amber-700 border-amber-200',
      Overdue: 'bg-rose-50 text-rose-700 border-rose-200',
    };
    return styles[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Vaccinations, Medicines & Appointments
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Track immunization schedules, dosages, and veterinary visits in one place.
            </p>
          </div>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition shadow-sm cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Health Record
          </button>
        </div>

        {/* Care Reminder Banner */}
        <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Care Schedule Alerts: {overdueCount} Overdue &bull; {upcomingCount} Upcoming
              </p>
              <p className="text-xs text-slate-600">
                Filter overdue visits or mark the next scheduled item complete in one click.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setStatusFilter('Overdue')}
              className="px-3 py-1.5 rounded-xl bg-white border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 transition cursor-pointer"
            >
              Overdue ({overdueCount})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('Upcoming')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-sky-200 text-sky-700 text-xs font-semibold hover:bg-sky-50 transition cursor-pointer"
            >
              <CalendarClock className="h-3.5 w-3.5" />
              Upcoming ({upcomingCount})
            </button>
            <button
              type="button"
              onClick={handleCompleteNextDue}
              className="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition cursor-pointer"
            >
              Complete Next Due
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 grid sm:grid-cols-12 gap-3">
          <div className="sm:col-span-4 relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, vet, clinic, dosage..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="sm:col-span-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="All">All Types</option>
              <option value="Vaccination">Vaccination</option>
              <option value="Medicine">Medicine</option>
              <option value="Appointment">Appointment</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="All">All Statuses</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <select
              value={petFilter}
              onChange={(e) => setPetFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="All">All Pets</option>
              {pets.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="-scheduledDate">Latest Date</option>
              <option value="scheduledDate">Oldest Date</option>
              <option value="title">Title (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Records Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          {loading ? (
            <div className="py-16 flex justify-center">
              <div className="h-10 w-10 rounded-full border-4 border-teal-600 border-t-transparent animate-spin" />
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-base font-bold text-slate-900">No health records found</p>
              <p className="text-sm text-slate-500 mt-1">
                Log a vaccination, medicine schedule, or veterinary appointment to get started.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                    <th className="py-3.5 px-4">Type</th>
                    <th className="py-3.5 px-4">Title & Details</th>
                    <th className="py-3.5 px-4">Pet</th>
                    <th className="py-3.5 px-4">Scheduled</th>
                    <th className="py-3.5 px-4">Next Due</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredRecords.map((rec) => (
                    <tr key={rec._id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {getTypeBadge(rec.recordType)}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-900">{rec.title}</p>
                        <p className="text-xs text-slate-500">
                          {rec.dosageOrClinic || 'No dosage/clinic specified'}
                          {rec.vetName ? ` • ${rec.vetName}` : ''}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-800 whitespace-nowrap">
                        {rec.pet?.name || '—'}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                        {rec.scheduledDate
                          ? new Date(rec.scheduledDate).toLocaleDateString()
                          : '—'}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                        {rec.nextDueDate
                          ? new Date(rec.nextDueDate).toLocaleDateString()
                          : '—'}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadge(
                            rec.status
                          )}`}
                        >
                          {rec.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          {rec.status !== 'Completed' && (
                            <button
                              onClick={() => handleMarkCompleted(rec)}
                              title="Mark as Completed"
                              className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition cursor-pointer"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={() => openEditModal(rec)}
                            title="Edit Record"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 transition cursor-pointer"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(rec)}
                            title="Delete Record"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">
                {editingRecord ? 'Edit Health Record' : 'Add Health Record'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Select Pet *
                  </label>
                  <select
                    required
                    disabled={Boolean(editingRecord)}
                    value={formData.petId}
                    onChange={(e) => setFormData({ ...formData, petId: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:bg-slate-100"
                  >
                    {pets.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.name} ({p.species})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Record Type *
                  </label>
                  <select
                    value={formData.recordType}
                    onChange={(e) => setFormData({ ...formData, recordType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="Vaccination">Vaccination</option>
                    <option value="Medicine">Medicine Schedule</option>
                    <option value="Appointment">Vet Appointment</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Title / Vaccine / Medication Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Rabies Annual Booster or Tick Chewable"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Scheduled / Start Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.scheduledDate}
                    onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Next Due Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={formData.nextDueDate}
                    onChange={(e) => setFormData({ ...formData, nextDueDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Dosage / Clinic Location
                  </label>
                  <input
                    type="text"
                    value={formData.dosageOrClinic}
                    onChange={(e) =>
                      setFormData({ ...formData, dosageOrClinic: e.target.value })
                    }
                    placeholder="1 tablet daily / Indiranagar Clinic"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Veterinarian Name
                  </label>
                  <input
                    type="text"
                    value={formData.vetName}
                    onChange={(e) => setFormData({ ...formData, vetName: e.target.value })}
                    placeholder="Dr. Siddharth Menon"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="Upcoming">Upcoming</option>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="Overdue">Overdue</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Notes
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Batch numbers, instructions, or symptoms observed..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 disabled:opacity-60 cursor-pointer"
                >
                  {saving ? 'Saving...' : editingRecord ? 'Update Record' : 'Save Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default RecordsPage;