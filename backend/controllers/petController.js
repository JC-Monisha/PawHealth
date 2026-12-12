const Pet = require('../models/Pet');
const HealthRecord = require('../models/HealthRecord');

// @desc    Get pets (own pets for user, or all pets if ?all=true for admin)
// @route   GET /api/pets
// @access  Private
const getPets = async (req, res, next) => {
  try {
    const { search = '', species = '', sort = '-createdAt', all = 'false' } = req.query;

    const query = {};
    if (!(req.user.role === 'admin' && all === 'true')) {
      query.owner = req.user._id;
    }

    if (species && species !== 'All') {
      query.species = species;
    }

    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { name: regex },
        { breed: regex },
        { microchipId: regex },
        { allergies: regex },
      ];
    }

    const pets = await Pet.find(query)
      .populate('owner', 'name email city')
      .sort(sort);

    res.status(200).json({
      success: true,
      count: pets.length,
      pets,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single pet by ID (with its health records)
// @route   GET /api/pets/:id
// @access  Private
const getPetById = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id).populate('owner', 'name email phone city');

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Pet profile not found.',
      });
    }

    if (pet.owner._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this pet profile.',
      });
    }

    const records = await HealthRecord.find({ pet: pet._id }).sort('-scheduledDate');

    res.status(200).json({
      success: true,
      pet,
      records,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new pet profile
// @route   POST /api/pets
// @access  Private
const createPet = async (req, res, next) => {
  try {
    const {
      name,
      species,
      breed,
      gender,
      ageYears,
      weightKg,
      microchipId,
      allergies,
      notes,
    } = req.body;

    if (!name || !species || !breed || ageYears === undefined || weightKg === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Name, species, breed, age, and weight are required.',
      });
    }

    const pet = await Pet.create({
      owner: req.user._id,
      name,
      species,
      breed,
      gender,
      ageYears: Number(ageYears),
      weightKg: Number(weightKg),
      microchipId,
      allergies,
      notes,
    });

    res.status(201).json({
      success: true,
      message: `${pet.name}'s profile has been added.`,
      pet,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a pet profile
// @route   PUT /api/pets/:id
// @access  Private
const updatePet = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Pet profile not found.',
      });
    }

    if (pet.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this pet profile.',
      });
    }

    const fields = [
      'name',
      'species',
      'breed',
      'gender',
      'ageYears',
      'weightKg',
      'microchipId',
      'allergies',
      'notes',
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        pet[field] = req.body[field];
      }
    });

    const updatedPet = await pet.save();

    res.status(200).json({
      success: true,
      message: `${updatedPet.name}'s profile updated.`,
      pet: updatedPet,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a pet profile and its associated health records
// @route   DELETE /api/pets/:id
// @access  Private
const deletePet = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Pet profile not found.',
      });
    }

    if (pet.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this pet profile.',
      });
    }

    await HealthRecord.deleteMany({ pet: pet._id });
    await pet.deleteOne();

    res.status(200).json({
      success: true,
      message: `${pet.name}'s profile and associated health records were deleted.`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
};