const Room = require('../models/Room');
const Hotel = require('../models/Hotel');

// @desc    Create a room for a hotel
// @route   POST /api/rooms
// @access  Admin
const createRoom = async (req, res, next) => {
  try {
    const { hotelId, roomNumber, roomType, pricePerNight, capacity, description, amenities, images, isAvailable } = req.body;

    if (!hotelId || !roomNumber || !roomType || pricePerNight === undefined || capacity === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide hotelId, roomNumber, roomType, pricePerNight, and capacity',
      });
    }

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Associated hotel not found',
      });
    }

    const room = await Room.create({
      hotelId,
      roomNumber,
      roomType,
      pricePerNight,
      capacity,
      description: description || '',
      amenities: amenities || [],
      images: images || [],
      isAvailable: isAvailable !== undefined ? isAvailable : true,
    });

    // Add room reference to hotel
    hotel.rooms.push(room._id);
    await hotel.save();

    return res.status(201).json({
      success: true,
      message: 'Room created successfully',
      data: room,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a room
// @route   PUT /api/rooms/:id
// @access  Admin
const updateRoom = async (req, res, next) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found',
      });
    }

    const { roomNumber, roomType, pricePerNight, capacity, description, amenities, images, isAvailable } = req.body;

    if (roomNumber !== undefined) room.roomNumber = roomNumber;
    if (roomType !== undefined) room.roomType = roomType;
    if (pricePerNight !== undefined) room.pricePerNight = pricePerNight;
    if (capacity !== undefined) room.capacity = capacity;
    if (description !== undefined) room.description = description;
    if (amenities !== undefined) room.amenities = amenities;
    if (images !== undefined) room.images = images;
    if (isAvailable !== undefined) room.isAvailable = isAvailable;

    const updatedRoom = await room.save();

    return res.status(200).json({
      success: true,
      message: 'Room updated successfully',
      data: updatedRoom,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a room
// @route   DELETE /api/rooms/:id
// @access  Admin
const deleteRoom = async (req, res, next) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found',
      });
    }

    // Pull room ID from Hotel document
    await Hotel.findByIdAndUpdate(room.hotelId, {
      $pull: { rooms: room._id },
    });

    await room.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Room deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRoom,
  updateRoom,
  deleteRoom,
};
