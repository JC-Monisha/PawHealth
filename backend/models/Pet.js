const mongoose = require('mongoose');

const petSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Pet owner is required'],
    },
    name: {
      type: String,
      required: [true, 'Pet name is required'],
      trim: true,
      maxlength: [60, 'Pet name cannot exceed 60 characters'],
    },
    species: {
      type: String,
      required: [true, 'Species is required'],
      enum: ['Dog', 'Cat', 'Bird', 'Rabbit', 'Hamster', 'Other'],
    },
    breed: {
      type: String,
      required: [true, 'Breed is required'],
      trim: true,
      maxlength: [80, 'Breed cannot exceed 80 characters'],
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Unknown'],
      default: 'Unknown',
    },
    ageYears: {
      type: Number,
      required: [true, 'Age in years is required'],
      min: [0, 'Age cannot be negative'],
      max: [40, 'Age seems unrealistic'],
    },
    weightKg: {
      type: Number,
      required: [true, 'Weight in kg is required'],
      min: [0.05, 'Weight must be greater than 0'],
      max: [200, 'Weight seems unrealistic'],
    },
    microchipId: {
      type: String,
      trim: true,
      default: '',
    },
    allergies: {
      type: String,
      trim: true,
      default: 'None reported',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Pet', petSchema);