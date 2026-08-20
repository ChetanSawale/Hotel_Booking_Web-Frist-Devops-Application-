const Booking = require('../models/Booking');
const Room = require('../models/Room');
const { checkRoomAvailability } = require('./availabilityService');

/**
 * Creates a new room booking with double-booking prevention and price calculation.
 */
const createBooking = async ({ userId, roomId, checkInDate, checkOutDate, guests }) => {
  const room = await Room.findById(roomId);
  if (!room) {
    const err = new Error('Room not found');
    err.statusCode = 404;
    throw err;
  }

  if (!room.isAvailable) {
    const err = new Error('Room is currently marked unavailable by hotel management');
    err.statusCode = 400;
    throw err;
  }

  if (guests > room.capacity) {
    const err = new Error(`Guest count (${guests}) exceeds room capacity (${room.capacity})`);
    err.statusCode = 400;
    throw err;
  }

  const isAvailable = await checkRoomAvailability(roomId, checkInDate, checkOutDate);
  if (!isAvailable) {
    const err = new Error('Room is not available for the selected dates');
    err.statusCode = 400;
    throw err;
  }

  const start = new Date(checkInDate);
  const end = new Date(checkOutDate);
  const timeDiff = end.getTime() - start.getTime();
  const numberOfNights = Math.ceil(timeDiff / (1000 * 3600 * 24));

  if (numberOfNights <= 0) {
    const err = new Error('Check-out date must be after check-in date');
    err.statusCode = 400;
    throw err;
  }

  const pricePerNight = room.pricePerNight;
  const totalPrice = numberOfNights * pricePerNight;

  const booking = await Booking.create({
    userId,
    hotelId: room.hotelId,
    roomId: room._id,
    checkInDate: start,
    checkOutDate: end,
    guests,
    numberOfNights,
    pricePerNight,
    totalPrice,
    status: 'confirmed',
    paymentStatus: 'paid',
  });

  return booking;
};

module.exports = {
  createBooking,
};
