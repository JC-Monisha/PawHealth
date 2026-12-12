const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Pet = require('../models/Pet');
const HealthRecord = require('../models/HealthRecord');

const generateToken = (id, role) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET environment variable is required');
  }

  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please fill all fields.' });
    }

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) {
      return res.status(400).json({ message: 'Email already registered.' });
    }

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      role: 'user',
    });

    res.status(201).json({
      success: true,
      message: 'Account created!',
      token: generateToken(user._id, user.role),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error('REGISTER ERROR:', err);
    res.status(500).json({ message: err.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password, expectedRole } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase().trim() }).select('+password');

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (user.isActive === false) {
      return res.status(403).json({ message: 'Account deactivated by admin.' });
    }

    if (expectedRole && user.role !== expectedRole) {
      return res.status(403).json({
        message:
          user.role === 'admin'
            ? 'Please use the Admin Login Portal.'
            : 'Access denied. Admin account required.',
      });
    }

    res.json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token: generateToken(user._id, user.role),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error('LOGIN ERROR:', err);
    res.status(500).json({ message: err.message });
  }
};

exports.getMe = async (req, res) => {
  res.json({ success: true, user: req.user });
};

exports.seedDemoData = async (req, res) => {
  try {
    let demoUser = await User.findOne({ email: 'ananya@pawhealth.io' });
    if (!demoUser) {
      demoUser = await User.create({
        name: 'Ananya Sharma',
        email: 'ananya@pawhealth.io',
        password: 'UserPassword123',
        role: 'user',
      });
    }

    let demoAdmin = await User.findOne({ email: 'admin@pawhealth.io' });
    if (!demoAdmin) {
      demoAdmin = await User.create({
        name: 'Dr. Vikram Rao',
        email: 'admin@pawhealth.io',
        password: 'AdminPassword123',
        role: 'admin',
      });
    }

    const petCount = await Pet.countDocuments({ owner: demoUser._id });
    if (petCount === 0) {
      const bruno = await Pet.create({
        owner: demoUser._id,
        name: 'Bruno',
        species: 'Dog',
        breed: 'Golden Retriever',
        gender: 'Male',
        ageYears: 3,
        weightKg: 29.5,
        microchipId: 'CHIP-9820004123',
        allergies: 'Chicken meal',
        notes: 'Annual checkup scheduled every winter.',
      });

      const luna = await Pet.create({
        owner: demoUser._id,
        name: 'Luna',
        species: 'Cat',
        breed: 'Persian',
        gender: 'Female',
        ageYears: 2,
        weightKg: 4.2,
        microchipId: 'CHIP-9820009911',
        allergies: 'None reported',
      });

      await HealthRecord.insertMany([
        {
          owner: demoUser._id,
          pet: bruno._id,
          recordType: 'Vaccination',
          title: 'Rabies Annual Booster',
          scheduledDate: new Date(),
          nextDueDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          dosageOrClinic: 'Cessna Lifeline Vet Clinic',
          vetName: 'Dr. Siddharth Menon',
          status: 'Completed',
        },
        {
          owner: demoUser._id,
          pet: bruno._id,
          recordType: 'Medicine',
          title: 'Simparica Trio Chewable',
          scheduledDate: new Date(),
          dosageOrClinic: '1 tablet monthly',
          vetName: 'Dr. Siddharth Menon',
          status: 'Active',
        },
        {
          owner: demoUser._id,
          pet: luna._id,
          recordType: 'Appointment',
          title: 'Dental & Coat Wellness Check',
          scheduledDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
          dosageOrClinic: 'Indiranagar Pet Care',
          vetName: 'Dr. Kavita Nair',
          status: 'Upcoming',
        },
      ]);
    }

    res.json({ success: true, message: 'Expo demo accounts & pets loaded!' });
  } catch (err) {
    console.error('SEED ERROR:', err);
    res.status(500).json({ message: err.message });
  }
};