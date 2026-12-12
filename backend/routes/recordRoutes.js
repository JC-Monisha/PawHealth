const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
  getDashboardStats,
} = require('../controllers/recordController');

// Dashboard statistics
router.get('/stats', protect, getDashboardStats);

// Get all records and create a new record
router.route('/')
  .get(protect, getRecords)
  .post(protect, createRecord);

// Update and delete a record
router.route('/:id')
  .put(protect, updateRecord)
  .delete(protect, deleteRecord);

module.exports = router;