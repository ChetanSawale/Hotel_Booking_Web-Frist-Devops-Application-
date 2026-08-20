const Hotel = require('../models/Hotel');
const Room = require('../models/Room');
const User = require('../models/User');
const Booking = require('../models/Booking');

// @desc    Get aggregated admin platform analytics
// @route   GET /api/admin/stats
// @access  Admin
const getAdminStats = async (req, res, next) => {
  try {
    const totalHotels = await Hotel.countDocuments();
    const totalRooms = await Room.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalBookings = await Booking.countDocuments();

    const confirmedBookings = await Booking.countDocuments({ status: { $in: ['confirmed', 'completed'] } });
    const cancelledBookings = await Booking.countDocuments({ status: 'cancelled' });

    const revenueResult = await Booking.aggregate([
      { $match: { status: { $in: ['confirmed', 'completed'] } } },
      { $group: { _id: null, totalRevenue: { $sum: '$totalPrice' } } },
    ]);

    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    return res.status(200).json({
      success: true,
      message: 'Admin stats retrieved successfully',
      data: {
        totalHotels,
        totalRooms,
        totalUsers,
        totalBookings,
        confirmedBookings,
        cancelledBookings,
        totalRevenue,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all bookings in system
// @route   GET /api/admin/bookings
// @access  Admin
const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('userId', 'name email phone')
      .populate('hotelId', 'name location')
      .populate('roomId', 'roomNumber roomType pricePerNight')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: 'All system bookings retrieved',
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registered users
// @route   GET /api/admin/users
// @access  Admin
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: 'All users retrieved',
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking status (e.g. mark completed/confirmed/cancelled)
// @route   PATCH /api/admin/bookings/:id/status
// @access  Admin
const updateBookingStatus = async (req, res, next) => {
  try {
    const { status, paymentStatus } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    if (status) booking.status = status;
    if (paymentStatus) booking.paymentStatus = paymentStatus;

    await booking.save();

    return res.status(200).json({
      success: true,
      message: 'Booking status updated successfully',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminStats,
  getAllBookings,
  getAllUsers,
  updateBookingStatus,
};
