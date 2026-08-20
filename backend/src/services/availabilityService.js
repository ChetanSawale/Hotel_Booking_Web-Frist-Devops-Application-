const Booking = require('../models/Booking');

/**
 * Checks if a given room is available for the specified date range.
 * Overlap Logic: RequestedCheckIn < ExistingCheckOut AND RequestedCheckOut > ExistingCheckIn
 * Ignores bookings with status === 'cancelled'.
 * 
 * @param {string} roomId - ObjectId of the room
 * @param {Date|string} checkInDate - Requested check-in date
 * @param {Date|string} checkOutDate - Requested check-out date
 * @param {string} [excludeBookingId] - Optional booking ID to exclude (for booking updates)
 * @returns {Promise<boolean>} - True if available, false if overlapping booking exists
 */
const checkRoomAvailability = async (roomId, checkInDate, checkOutDate, excludeBookingId = null) => {
  const reqCheckIn = new Date(checkInDate);
  const reqCheckOut = new Date(checkOutDate);

  if (isNaN(reqCheckIn.getTime()) || isNaN(reqCheckOut.getTime())) {
    throw new Error('Invalid check-in or check-out date format');
  }

  if (reqCheckIn >= reqCheckOut) {
    throw new Error('Check-out date must be strictly after check-in date');
  }

  const query = {
    roomId: roomId,
    status: { $ne: 'cancelled' },
    $and: [
      { checkInDate: { $lt: reqCheckOut } },
      { checkOutDate: { $gt: reqCheckIn } },
    ],
  };

  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId };
  }

  const overlappingBooking = await Booking.findOne(query);

  return !overlappingBooking;
};

module.exports = {
  checkRoomAvailability,
};
