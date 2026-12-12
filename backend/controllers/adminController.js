const User = require('../models/User');
const Pet = require('../models/Pet');
const HealthRecord = require('../models/HealthRecord');

// @desc    Get all users (excluding passwords)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort('-createdAt');

    const usersWithCounts = await Promise.all(
      users.map(async (u) => {
        const petCount = await Pet.countDocuments({ owner: u._id });
        const recordCount = await HealthRecord.countDocuments({ owner: u._id });
        return {
          ...u.toObject(),
          petCount,
          recordCount,
        };
      })
    );

    res.status(200).json({
      success: true,
      count: usersWithCounts.length,
      users: usersWithCounts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle user active status (Admin only)
// @route   PATCH /api/admin/users/:id/status
// @access  Private/Admin
const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot deactivate your own admin account.',
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      success: true,
      message: `User ${user.name} is now ${user.isActive ? 'Active' : 'Inactive'}.`,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Admin platform overview summary
// @route   GET /api/admin/overview
// @access  Private/Admin
const getAdminOverview = async (req, res, next) => {
  try {
    const [totalUsers, totalPets, totalRecords, overdueRecords, upcomingRecords] =
      await Promise.all([
        User.countDocuments({ role: 'user' }),
        Pet.countDocuments(),
        HealthRecord.countDocuments(),
        HealthRecord.countDocuments({ status: 'Overdue' }),
        HealthRecord.countDocuments({ status: 'Upcoming' }),
      ]);

    res.status(200).json({
      success: true,
      overview: {
        totalUsers,
        totalPets,
        totalRecords,
        overdueRecords,
        upcomingRecords,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  toggleUserStatus,
  getAdminOverview,
};