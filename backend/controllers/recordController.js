const HealthRecord = require('../models/HealthRecord');
const Pet = require('../models/Pet');

// @desc    Get health records with search, filter by type/status/pet, and sorting
// @route   GET /api/records
// @access  Private
const getRecords = async (req, res, next) => {
  try {
    const {
      search = '',
      recordType = '',
      status = '',
      petId = '',
      sort = '-scheduledDate',
      all = 'false',
    } = req.query;

    const query = {};
    if (!(req.user.role === 'admin' && all === 'true')) {
      query.owner = req.user._id;
    }

    if (recordType && recordType !== 'All') {
      query.recordType = recordType;
    }

    if (status && status !== 'All') {
      query.status = status;
    }

    if (petId && petId !== 'All') {
      query.pet = petId;
    }

    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: regex },
        { dosageOrClinic: regex },
        { vetName: regex },
        { notes: regex },
      ];
    }

    const records = await HealthRecord.find(query)
      .populate('pet', 'name species breed')
      .populate('owner', 'name email')
      .sort(sort);

    res.status(200).json({
      success: true,
      count: records.length,
      records,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a health record (Vaccination, Medicine, or Appointment)
// @route   POST /api/records
// @access  Private
const createRecord = async (req, res, next) => {
  try {
    const {
      petId,
      recordType,
      title,
      scheduledDate,
      nextDueDate,
      dosageOrClinic,
      vetName,
      status,
      notes,
    } = req.body;

    if (!petId || !recordType || !title || !scheduledDate) {
      return res.status(400).json({
        success: false,
        message: 'Pet, record type, title, and scheduled date are required.',
      });
    }

    const pet = await Pet.findById(petId);
    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Selected pet does not exist.',
      });
    }

    if (pet.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to add records for this pet.',
      });
    }

    const record = await HealthRecord.create({
      pet: pet._id,
      owner: pet.owner,
      recordType,
      title,
      scheduledDate,
      nextDueDate: nextDueDate || null,
      dosageOrClinic,
      vetName,
      status: status || 'Upcoming',
      notes,
    });

    const populated = await record.populate('pet', 'name species breed');

    res.status(201).json({
      success: true,
      message: `${record.recordType} record added for ${pet.name}.`,
      record: populated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a health record
// @route   PUT /api/records/:id
// @access  Private
const updateRecord = async (req, res, next) => {
  try {
    const record = await HealthRecord.findById(req.params.id);

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Health record not found.',
      });
    }

    if (record.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this record.',
      });
    }

    const allowedFields = [
      'recordType',
      'title',
      'scheduledDate',
      'nextDueDate',
      'dosageOrClinic',
      'vetName',
      'status',
      'notes',
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        record[field] = req.body[field];
      }
    });

    const updated = await record.save();
    await updated.populate('pet', 'name species breed');

    res.status(200).json({
      success: true,
      message: 'Health record updated successfully.',
      record: updated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a health record
// @route   DELETE /api/records/:id
// @access  Private
const deleteRecord = async (req, res, next) => {
  try {
    const record = await HealthRecord.findById(req.params.id);

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Health record not found.',
      });
    }

    if (record.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this record.',
      });
    }

    await record.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Health record deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get real-time analytics for dashboard charts & KPI cards
// @route   GET /api/records/stats
// @access  Private
const getDashboardStats = async (req, res, next) => {
  try {
    const isAdminOverview = req.user.role === 'admin' && req.query.scope === 'global';
    const matchFilter = isAdminOverview ? {} : { owner: req.user._id };

    const [pets, records] = await Promise.all([
      Pet.find(matchFilter),
      HealthRecord.find(matchFilter).populate('pet', 'name species'),
    ]);

    const totalPets = pets.length;
    const totalRecords = records.length;
    const upcomingCount = records.filter((r) => r.status === 'Upcoming').length;
    const overdueCount = records.filter((r) => r.status === 'Overdue').length;
    const completedCount = records.filter((r) => r.status === 'Completed').length;
    const activeMedicineCount = records.filter(
      (r) => r.recordType === 'Medicine' && r.status === 'Active'
    ).length;

    // Breakdown by record type for Bar/Pie chart
    const typeCounts = {
      Vaccination: records.filter((r) => r.recordType === 'Vaccination').length,
      Medicine: records.filter((r) => r.recordType === 'Medicine').length,
      Appointment: records.filter((r) => r.recordType === 'Appointment').length,
    };

    const recordsByTypeChart = Object.entries(typeCounts).map(([name, count]) => ({
      name,
      count,
    }));

    // Breakdown by status for chart
    const statusCounts = {
      Upcoming: upcomingCount,
      Active: records.filter((r) => r.status === 'Active').length,
      Completed: completedCount,
      Overdue: overdueCount,
    };

    const recordsByStatusChart = Object.entries(statusCounts).map(([name, count]) => ({
      name,
      count,
    }));

    // Breakdown by pet species
    const speciesMap = {};
    pets.forEach((pet) => {
      speciesMap[pet.species] = (speciesMap[pet.species] || 0) + 1;
    });

    const petsBySpeciesChart = Object.entries(speciesMap).map(([name, value]) => ({
      name,
      value,
    }));

    res.status(200).json({
      success: true,
      kpis: {
        totalPets,
        totalRecords,
        upcomingCount,
        overdueCount,
        completedCount,
        activeMedicineCount,
      },
      charts: {
        recordsByTypeChart,
        recordsByStatusChart,
        petsBySpeciesChart,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
  getDashboardStats,
};