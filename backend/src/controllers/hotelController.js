const Hotel = require('../models/Hotel');
const Room = require('../models/Room');
const Booking = require('../models/Booking');

// @desc    Get all hotels with search & dynamic filtering
// @route   GET /api/hotels
// @access  Public
const getHotels = async (req, res, next) => {
  try {
    const { city, minRating, minPrice, maxPrice, roomType, guests, checkIn, checkOut, amenity } = req.query;

    const filter = {};

    // Destination / City regex search
    if (city) {
      filter['location.city'] = { $regex: city, $options: 'i' };
    }

    // Minimum rating filter
    if (minRating) {
      filter.rating = { $gte: Number(minRating) };
    }

    // Amenity filter
    if (amenity) {
      filter.amenities = { $in: Array.isArray(amenity) ? amenity : [amenity] };
    }

    let hotels = await Hotel.find(filter).populate('rooms');

    // Filter hotels based on room requirements (roomType, price, guest capacity, and date availability)
    if (minPrice || maxPrice || roomType || guests || (checkIn && checkOut)) {
      const availableHotelIds = new Set();

      for (const hotel of hotels) {
        let matchingRooms = hotel.rooms.filter((room) => room.isAvailable);

        if (roomType) {
          matchingRooms = matchingRooms.filter((r) => r.roomType === roomType);
        }
        if (guests) {
          matchingRooms = matchingRooms.filter((r) => r.capacity >= Number(guests));
        }
        if (minPrice) {
          matchingRooms = matchingRooms.filter((r) => r.pricePerNight >= Number(minPrice));
        }
        if (maxPrice) {
          matchingRooms = matchingRooms.filter((r) => r.pricePerNight <= Number(maxPrice));
        }

        // Date availability filtering
        if (checkIn && checkOut && matchingRooms.length > 0) {
          const reqIn = new Date(checkIn);
          const reqOut = new Date(checkOut);

          const roomIds = matchingRooms.map((r) => r._id);
          const overlappingBookings = await Booking.find({
            roomId: { $in: roomIds },
            status: { $ne: 'cancelled' },
            $and: [{ checkInDate: { $lt: reqOut } }, { checkOutDate: { $gt: reqIn } }],
          });

          const bookedRoomIds = new Set(overlappingBookings.map((b) => b.roomId.toString()));
          matchingRooms = matchingRooms.filter((r) => !bookedRoomIds.has(r._id.toString()));
        }

        if (matchingRooms.length > 0) {
          availableHotelIds.add(hotel._id.toString());
        }
      }

      hotels = hotels.filter((h) => availableHotelIds.has(h._id.toString()));
    }

    return res.status(200).json({
      success: true,
      message: 'Hotels fetched successfully',
      data: hotels,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single hotel by ID with populated rooms
// @route   GET /api/hotels/:id
// @access  Public
const getHotelById = async (req, res, next) => {
  try {
    const hotel = await Hotel.findById(req.params.id).populate('rooms');

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Hotel details retrieved',
      data: hotel,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a hotel
// @route   POST /api/hotels
// @access  Admin
const createHotel = async (req, res, next) => {
  try {
    const { name, description, location, images, amenities } = req.body;

    if (!name || !description || !location || !location.city || !location.country || !location.address) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required hotel fields (name, description, location details)',
      });
    }

    const hotel = await Hotel.create({
      name,
      description,
      location,
      images: images || [],
      amenities: amenities || [],
    });

    return res.status(201).json({
      success: true,
      message: 'Hotel created successfully',
      data: hotel,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a hotel
// @route   PUT /api/hotels/:id
// @access  Admin
const updateHotel = async (req, res, next) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found',
      });
    }

    const { name, description, location, images, amenities } = req.body;

    hotel.name = name || hotel.name;
    hotel.description = description || hotel.description;
    if (location) {
      hotel.location = { ...hotel.location.toObject(), ...location };
    }
    if (images) hotel.images = images;
    if (amenities) hotel.amenities = amenities;

    const updatedHotel = await hotel.save();

    return res.status(200).json({
      success: true,
      message: 'Hotel updated successfully',
      data: updatedHotel,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a hotel and its associated rooms
// @route   DELETE /api/hotels/:id
// @access  Admin
const deleteHotel = async (req, res, next) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found',
      });
    }

    // Remove all associated rooms
    await Room.deleteMany({ hotelId: hotel._id });
    await hotel.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Hotel and associated rooms removed successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get rooms for a specific hotel
// @route   GET /api/hotels/:id/rooms
// @access  Public
const getHotelRooms = async (req, res, next) => {
  try {
    const rooms = await Room.find({ hotelId: req.params.id });

    return res.status(200).json({
      success: true,
      message: 'Hotel rooms retrieved',
      data: rooms,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHotels,
  getHotelById,
  createHotel,
  updateHotel,
  deleteHotel,
  getHotelRooms,
};
