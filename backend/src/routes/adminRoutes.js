const express = require('express');
const router = express.Router();
const {
  getAdminStats,
  getAllBookings,
  getAllUsers,
  updateBookingStatus,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.use(protect, adminOnly);

router.get('/stats', getAdminStats);
router.get('/bookings', getAllBookings);
router.get('/users', getAllUsers);
router.patch('/bookings/:id/status', updateBookingStatus);

module.exports = router;
