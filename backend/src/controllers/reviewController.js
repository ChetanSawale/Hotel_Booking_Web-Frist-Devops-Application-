const Review = require('../models/Review');
const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');

// @desc    Create a review for a completed stay
// @route   POST /api/reviews
// @access  Protected
const createReview = async (req, res, next) => {
  try {
    const { hotelId, bookingId, rating, comment } = req.body;

    if (!hotelId || !bookingId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Please provide hotelId, bookingId, rating, and comment',
      });
    }

    const numericRating = Number(rating);
    if (numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5',
      });
    }

    // Verify booking belongs to user
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Associated booking not found',
      });
    }

    if (booking.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You can only review bookings made by your account',
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Cannot review a cancelled booking',
      });
    }

    // Check duplicate review for bookingId
    const existingReview = await Review.findOne({ bookingId });
    if (existingReview) {
      return res.status(409).json({
        success: false,
        message: 'You have already submitted a review for this stay',
      });
    }

    const review = await Review.create({
      userId: req.user._id,
      hotelId,
      bookingId,
      rating: numericRating,
      comment,
    });

    // Update Hotel aggregate rating & review count
    const allHotelReviews = await Review.find({ hotelId });
    const numReviews = allHotelReviews.length;
    const avgRating = allHotelReviews.reduce((acc, item) => item.rating + acc, 0) / numReviews;

    await Hotel.findByIdAndUpdate(hotelId, {
      rating: Math.round(avgRating * 10) / 10,
      numReviews,
    });

    return res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get reviews for a hotel
// @route   GET /api/hotels/:id/reviews
// @access  Public
const getHotelReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ hotelId: req.params.id })
      .populate('userId', 'name')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: 'Hotel reviews retrieved',
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReview,
  getHotelReviews,
};
