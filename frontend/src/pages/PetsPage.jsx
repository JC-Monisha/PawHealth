import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  PawPrint,
  Scale,
  Calendar,
  Cpu,
  FileHeart,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';

const EMPTY_PET = {
  name: '',
  species: 'Dog',
  breed: '',
  gender: 'Male',
  ageYears: '',
  weightKg: '',
  microchipId: '',
  allergies: 'None reported',
  notes: '',
};

const INITIAL_DEMO_PETS = [
  {
    _id: 'pet_demo_1',
    name: 'Bruno',
    species: 'Dog',
    breed: 'Golden Retriever',
    gender: 'Male',
    ageYears: 3,
    weightKg: 28,
    microchipId: 'CHIP-9820004123',
    allergies: 'None reported',
    notes: 'Loves outdoor walks; annual rabies booster scheduled.',
  },
  {
    _id: 'pet_demo_2',
    name: 'Luna',
    species: 'Cat',
    breed: 'Indie',
    gender: 'Female',
    ageYears: 2,
    weightKg: 4.2,
    microchipId: 'CHIP-9820008891',
    allergies: 'Dairy sensitive',
    notes: 'Indoor cat; regular deworming and checkups.',
  },
];

const SAMPLE_PETS = [
  {
    name: 'Max',
    species: 'Dog',
    breed: 'Beagle',
    gender: 'Male',
    ageYears: 4,
    weightKg: 11.5,
    microchipId: 'CHIP-9820005501',
    allergies: 'Chicken treat mild rash',
    notes: 'Friendly with other dogs; needs monthly tick prevention.',
  },
  {
    name: 'Mochi',
    species: 'Cat',
    breed: 'British Shorthair',
    gender: 'Female',
    ageYears: 1.5,
    weightKg: 3.8,
    microchipId: 'CHIP-9820007740',
    allergies: 'None reported',
    notes: 'Calm indoor cat; routine checkup due this month.',
  },
];

const applyLocalFilterAndSort = (items, searchText, species, sort) => {
  let filtered = [...items];

  if (species !== 'All') {
    filtered = filtered.filter((p) => p.species === species);
  }

  if (searchText.trim()) {
    const q = searchText.trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        (p.name || '').toLowerCase().includes(q) ||
        (p.breed || '').toLowerCase().includes(q) ||
        (p.microchipId || '').toLowerCase().includes(q)
    );
  }

  if (sort === 'name') {
    filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  } else if (sort === '-ageYears') {
    filtered.sort((a, b) => Number(b.ageYears || 0) - Number(a.ageYears || 0));
  } else if (sort === '-weightKg') {
    filtered.sort((a, b) => Number(b.weightKg || 0) - Number(a.weightKg || 0));
  }

  return filtered;
};

const PetsPage = () => {
  const [pets, setPets] = useState([]);
  const [demoList, setDemoList] = useState(INITIAL_DEMO_PETS);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [usingLocalDemo, setUsingLocalDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState('All');
  const [sortBy, setSortBy] = useState('-createdAt');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingPet, setEditingPet] = useState(null);
  const [formData, setFormData] = useState(EMPTY_PET);
  const [saving, setSaving] = useState(false);
  const [summaryPet, setSummaryPet] = useState(null);

  const fetchPets = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.append('search', search.trim());
      if (speciesFilter !== 'All') params.append('species', speciesFilter);
      if (sortBy) params.append('sort', sortBy);

      const res = await api.get(`/pets?${params.toString()}`);
      const apiPets = res?.data?.pets;
      if (Array.isArray(apiPets)) {
        setPets(apiPets);
        setUsingLocalDemo(false);
      } else {
        setUsingLocalDemo(true);
        setPets(applyLocalFilterAndSort(demoList, search, speciesFilter, sortBy));
      }
    } catch {
      setUsingLocalDemo(true);
      setPets(applyLocalFilterAndSort(demoList, search, speciesFilter, sortBy));
    } finally {
      setLoading(false);
    }
  }, [search, speciesFilter, sortBy, demoList]);

  useEffect(() => {
    fetchPets();
  }, [fetchPets]);

  const handleQuickAddSample = () => {
    const template = SAMPLE_PETS[sampleIndex % SAMPLE_PETS.length];
    const newPet = {
      _id: `pet_sample_${Date.now()}`,
      ...template,
    };
    setSampleIndex((prev) => prev + 1);
    setDemoList((prev) => [newPet, ...prev]);
    setUsingLocalDemo(true);
    toast.success(`Added sample pet "${newPet.name}"!`);
  };

  const openCreateModal = () => {
    setEditingPet(null);
    setFormData(EMPTY_PET);
    setModalOpen(true);
  };

  const openEditModal = (pet) => {
    setEditingPet(pet);
    setFormData({
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      gender: pet.gender || 'Male',
      ageYears: pet.ageYears,
      weightKg: pet.weightKg,
      microchipId: pet.microchipId || '',
      allergies: pet.allergies || 'None reported',
      notes: pet.notes || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...formData,
      ageYears: Number(formData.ageYears),
      weightKg: Number(formData.weightKg),
    };

    try {
      if (usingLocalDemo) {
        if (editingPet) {
          const updated = demoList.map((item) =>
            item._id === editingPet._id ? { ...item, ...payload } : item
          );
          setDemoList(updated);
          toast.success('Pet profile updated!');
        } else {
          const created = {
            _id: `pet_${Date.now()}`,
            ...payload,
          };
          setDemoList([created, ...demoList]);
          toast.success('Pet profile created!');
        }
        setModalOpen(false);
        return;
      }

      if (editingPet) {
        const res = await api.put(`/pets/${editingPet._id}`, payload);
        toast.success(res.data?.message || 'Pet profile updated!');
      } else {
        const res = await api.post('/pets', payload);
        toast.success(res.data?.message || 'Pet profile created!');
      }
      setModalOpen(false);
      fetchPets();
    } catch {
      if (editingPet) {
        const updated = demoList.map((item) =>
          item._id === editingPet._id ? { ...item, ...payload } : item
        );
        setDemoList(updated);
        toast.success('Pet profile updated!');
      } else {
        const created = {
          _id: `pet_${Date.now()}`,
          ...payload,
        };
        setDemoList([created, ...demoList]);
        toast.success('Pet profile created!');
      }
      setUsingLocalDemo(true);
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (pet) => {
    const confirmed = window.confirm(
      `Delete ${pet.name}'s profile? This will also remove all health records linked to ${pet.name}.`
    );
    if (!confirmed) return;

    try {
      if (usingLocalDemo) {
        setDemoList(demoList.filter((item) => item._id !== pet._id));
        toast.success('Pet deleted.');
        return;
      }
      const res = await api.delete(`/pets/${pet._id}`);
      toast.success(res.data?.message || 'Pet deleted.');
      fetchPets();
    } catch {
      setDemoList(demoList.filter((item) => item._id !== pet._id));
      setUsingLocalDemo(true);
      toast.success('Pet deleted.');
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Pet Profiles</h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Create, update, and manage digital profiles for each of your pets.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleQuickAddSample}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-teal-200 text-teal-800 text-sm font-semibold hover:bg-teal-50 transition cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-teal-600" />
              Quick Sample Pet
            </button>
            <button
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition shadow-sm cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add New Pet
            </button>
          </div>
        </div>

        {/* Search, Filter & Sort Toolbar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 grid sm:grid-cols-12 gap-3">
          <div className="sm:col-span-5 relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by pet name, breed, or microchip..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              value={speciesFilter}
              onChange={(e) => setSpeciesFilter(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="All">All Species</option>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Bird">Bird</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Hamster">Hamster</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="-createdAt">Newest First</option>
              <option value="name">Name (A–Z)</option>
              <option value="-ageYears">Age (High–Low)</option>
              <option value="-weightKg">Weight (High–Low)</option>
            </select>
          </div>
        </div>

        {/* Pet Cards Grid */}
        {loading ? (
          <div className="py-16 flex justify-center">
            <div className="h-10 w-10 rounded-full border-4 border-teal-600 border-t-transparent animate-spin" />
          </div>
        ) : pets.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <PawPrint className="h-10 w-10 text-teal-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">No pet profiles found</h3>
            <p className="text-sm text-slate-500 mt-1">
              Add your pet&apos;s details to start tracking vaccinations and health records.
            </p>
            <button
              onClick={openCreateModal}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Pet Profile
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pets.map((pet) => (
              <div
                key={pet._id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-teal-300 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                        {pet.species} • {pet.gender}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 mt-2">{pet.name}</h3>
                      <p className="text-sm text-slate-600">{pet.breed}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => openEditModal(pet)}
                        title="Edit Pet"
                        className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 transition cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(pet)}
                        title="Delete Pet"
                        className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mt-4 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-teal-600 shrink-0" />
                      <div>
                        <p className="text-slate-400">Age</p>
                        <p className="font-bold text-slate-800">{pet.ageYears} Years</p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
                      <Scale className="h-4 w-4 text-teal-600 shrink-0" />
                      <div>
                        <p className="text-slate-400">Weight</p>
                        <p className="font-bold text-slate-800">{pet.weightKg} kg</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <Cpu className="h-3.5 w-3.5 text-slate-400" />
                      <span className="font-medium text-slate-700">Microchip:</span>{' '}
                      {pet.microchipId || 'Not registered'}
                    </p>
                    <p>
                      <span className="font-medium text-slate-700">Allergies:</span>{' '}
                      {pet.allergies || 'None reported'}
                    </p>
                    {pet.notes && (
                      <p className="text-slate-500 italic pt-1 line-clamp-2">&ldquo;{pet.notes}&rdquo;</p>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSummaryPet(pet)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 cursor-pointer"
                  >
                    <FileHeart className="h-3.5 w-3.5" />
                    Health Summary
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Health Summary Modal */}
      {summaryPet && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-xs font-semibold text-teal-700 uppercase">
                  Digital Health Card
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  {summaryPet.name} ({summaryPet.species})
                </h2>
              </div>
              <button
                onClick={() => setSummaryPet(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-sm text-slate-700">
              <p>
                <span className="font-semibold text-slate-900">Breed:</span> {summaryPet.breed}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Gender & Age:</span>{' '}
                {summaryPet.gender || 'Male'} &bull; {summaryPet.ageYears} yrs
              </p>
              <p>
                <span className="font-semibold text-slate-900">Weight:</span>{' '}
                {summaryPet.weightKg} kg
              </p>
              <p>
                <span className="font-semibold text-slate-900">Microchip ID:</span>{' '}
                {summaryPet.microchipId || 'Not registered'}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Allergies:</span>{' '}
                {summaryPet.allergies || 'None reported'}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Care Notes:</span>{' '}
                {summaryPet.notes || 'No extra notes.'}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSummaryPet(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <Link
                to="/records"
                onClick={() => setSummaryPet(null)}
                className="px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700"
              >
                Open Health Records
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">
                {editingPet ? `Edit ${editingPet.name}'s Profile` : 'Add New Pet Profile'}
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
                    Pet Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Bruno"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Species *
                  </label>
                  <select
                    value={formData.species}
                    onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Bird">Bird</option>
                    <option value="Rabbit">Rabbit</option>
                    <option value="Hamster">Hamster</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Breed *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.breed}
                    onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                    placeholder="Golden Retriever"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Gender
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Unknown">Unknown</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Age (Years) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="40"
                    required
                    value={formData.ageYears}
                    onChange={(e) => setFormData({ ...formData, ageYears: e.target.value })}
                    placeholder="3"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Weight (kg) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.05"
                    max="200"
                    required
                    value={formData.weightKg}
                    onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
                    placeholder="28.5"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Microchip ID
                  </label>
                  <input
                    type="text"
                    value={formData.microchipId}
                    onChange={(e) => setFormData({ ...formData, microchipId: e.target.value })}
                    placeholder="CHIP-9820004123"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Known Allergies
                  </label>
                  <input
                    type="text"
                    value={formData.allergies}
                    onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                    placeholder="None reported"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Care Notes
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Dietary preferences, temperament, or medical history..."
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
                  {saving ? 'Saving...' : editingPet ? 'Update Profile' : 'Create Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default PetsPage;