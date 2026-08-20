const Booking = require('../models/Booking');
const { createBooking } = require('../services/bookingService');

// @desc    Create new booking with double-booking prevention check
// @route   POST /api/bookings
// @access  Protected
const handleCreateBooking = async (req, res, next) => {
  try {
    const { roomId, checkInDate, checkOutDate, guests } = req.body;

    if (!roomId || !checkInDate || !checkOutDate || !guests) {
      return res.status(400).json({
        success: false,
        message: 'Please provide roomId, checkInDate, checkOutDate, and guests',
      });
    }

    const booking = await createBooking({
      userId: req.user._id,
      roomId,
      checkInDate,
      checkOutDate,
      guests: Number(guests),
    });

    return res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully',
      data: booking,
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

// @desc    Get logged in user's bookings
// @route   GET /api/bookings/my-bookings
// @access  Protected
const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate('hotelId', 'name location images rating')
      .populate('roomId', 'roomNumber roomType pricePerNight capacity')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: 'User bookings retrieved',
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single booking by ID
// @route   GET /api/bookings/:id
// @access  Protected
const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('hotelId', 'name location images rating')
      .populate('roomId', 'roomNumber roomType pricePerNight capacity amenities')
      .populate('userId', 'name email phone');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Only owner or admin can view
    if (booking.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied to this booking',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Booking details retrieved',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel a booking
// @route   PATCH /api/bookings/:id/cancel
// @access  Protected
const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Check permission
    if (booking.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this booking',
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking is already cancelled',
      });
    }

    booking.status = 'cancelled';
    booking.paymentStatus = 'refunded';
    await booking.save();

    return res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  handleCreateBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
};
