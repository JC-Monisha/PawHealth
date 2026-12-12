const mongoose = require('mongoose');

const healthRecordSchema = new mongoose.Schema(
  {
    pet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Pet',
      required: [true, 'Pet reference is required'],
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Owner reference is required'],
    },
    recordType: {
      type: String,
      required: [true, 'Record type is required'],
      enum: ['Vaccination', 'Medicine', 'Appointment'],
    },
    title: {
      type: String,
      required: [true, 'Record title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    scheduledDate: {
      type: Date,
      required: [true, 'Scheduled date is required'],
    },
    nextDueDate: {
      type: Date,
      default: null,
    },
    dosageOrClinic: {
      type: String,
      trim: true,
      default: '',
    },
    vetName: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['Upcoming', 'Active', 'Completed', 'Overdue'],
      default: 'Upcoming',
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

module.exports = mongoose.model('HealthRecord', healthRecordSchema);