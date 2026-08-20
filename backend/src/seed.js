const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Hotel = require('./models/Hotel');
const Room = require('./models/Room');
const Booking = require('./models/Booking');
const Review = require('./models/Review');

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    console.log('[Seeder] Clearing old records...');
    await User.deleteMany();
    await Hotel.deleteMany();
    await Room.deleteMany();
    await Booking.deleteMany();
    await Review.deleteMany();

    console.log('[Seeder] Creating default users...');
    const adminUser = await User.create({
      name: 'Executive Admin',
      email: 'admin@hotel.com',
      password: 'admin123',
      phone: '+1 (555) 019-2831',
      role: 'admin',
    });

    const demoUser = await User.create({
      name: 'Alex Morgan',
      email: 'user@hotel.com',
      password: 'user123',
      phone: '+1 (555) 392-1049',
      role: 'user',
    });

    console.log('[Seeder] Creating luxury hotels and rooms...');

    // Hotel 1: Grand Plaza Resort
    const hotel1 = await Hotel.create({
      name: 'Grand Plaza Resort & Spa',
      description: 'Experience unparalleled luxury in the heart of Paris. Featuring panoramic skyline views, world-class Michelin star dining, heated rooftop infinity pools, and holistic spa treatments.',
      location: {
        city: 'Paris',
        state: 'Île-de-France',
        country: 'France',
        address: '15 Avenue Montaigne, 75008 Paris',
      },
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Free High-Speed Wi-Fi', 'Infinity Pool', 'Spa & Wellness', 'Michelin Restaurant', '24/7 Concierge', 'Valet Parking', 'Airport Shuttle'],
      rating: 4.9,
      numReviews: 12,
      rooms: [],
    });

    const room1_1 = await Room.create({
      hotelId: hotel1._id,
      roomNumber: 'Suite 101',
      roomType: 'Suite',
      pricePerNight: 450,
      capacity: 2,
      description: 'Opulent Penthouse Suite featuring a private balcony overlooking the Eiffel Tower, king-sized plush mattress, and marble bathroom.',
      amenities: ['Eiffel Tower View', 'King Bed', 'Marble Bathroom', 'Mini Bar', 'Espresso Machine', 'Smart TV'],
      images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80'],
      isAvailable: true,
    });

    const room1_2 = await Room.create({
      hotelId: hotel1._id,
      roomNumber: 'Deluxe 204',
      roomType: 'Deluxe',
      pricePerNight: 280,
      capacity: 2,
      description: 'Elegantly furnished Deluxe room with French floor-to-ceiling windows, working desk, and designer bath products.',
      amenities: ['City View', 'Queen Bed', 'Walk-in Shower', 'High-Speed Wi-Fi', 'Safe'],
      images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'],
      isAvailable: true,
    });

    hotel1.rooms = [room1_1._id, room1_2._id];
    await hotel1.save();

    // Hotel 2: Azure Ocean Front Sanctuary
    const hotel2 = await Hotel.create({
      name: 'Azure Ocean Front Sanctuary',
      description: 'Nestled along pristine white sandy beaches in Malibu, Azure Sanctuary delivers private villa accommodations, overwater cabanas, private yacht charters, and sunset lounge access.',
      location: {
        city: 'Malibu',
        state: 'California',
        country: 'United States',
        address: '22800 Pacific Coast Hwy, Malibu, CA 90265',
      },
      images: [
        'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Private Beach', 'Oceanfront Dining', 'Helipad', 'Cocktail Lounge', 'Surfing Lessons', 'Fitness Center'],
      rating: 4.8,
      numReviews: 8,
      rooms: [],
    });

    const room2_1 = await Room.create({
      hotelId: hotel2._id,
      roomNumber: 'Villa 05',
      roomType: 'Family',
      pricePerNight: 620,
      capacity: 4,
      description: 'Exclusive beachfront family villa with plunge pool, direct ocean access, two master bedrooms, and personal butler service.',
      amenities: ['Private Plunge Pool', 'Oceanfront Terrace', '2 Master Bedrooms', 'Butler Service', 'Outdoor Shower'],
      images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80'],
      isAvailable: true,
    });

    const room2_2 = await Room.create({
      hotelId: hotel2._id,
      roomNumber: 'Suite 302',
      roomType: 'Double',
      pricePerNight: 340,
      capacity: 2,
      description: 'Serene coastal double room featuring teakwood furnishings, ocean breeze terrace, and rainfall shower.',
      amenities: ['Ocean View', 'Double Beds', 'Private Patio', 'Mini Fridge'],
      images: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80'],
      isAvailable: true,
    });

    hotel2.rooms = [room2_1._id, room2_2._id];
    await hotel2.save();

    // Hotel 3: Alpine Heritage Lodge
    const hotel3 = await Hotel.create({
      name: 'Alpine Heritage Lodge & Spa',
      description: 'Tucked away in the snow-capped Swiss Alps of Zermatt, offering ski-in/ski-out access, cozy fireplace lounges, gourmet fondue dining, and geothermal thermal baths.',
      location: {
        city: 'Zermatt',
        state: 'Valais',
        country: 'Switzerland',
        address: 'Bahnhofstrasse 42, 3920 Zermatt',
      },
      images: [
        'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Ski-in / Ski-out', 'Thermal Baths', 'Stone Fireplace', 'Wine Cellar', 'Sauna', 'Free Breakfast'],
      rating: 4.7,
      numReviews: 15,
      rooms: [],
    });

    const room3_1 = await Room.create({
      hotelId: hotel3._id,
      roomNumber: 'Chalet 12',
      roomType: 'Deluxe',
      pricePerNight: 390,
      capacity: 2,
      description: 'Rustic luxury alpine room with timber wood walls, stone fireplace, and Matterhorn mountain views.',
      amenities: ['Matterhorn View', 'Fireplace', 'Heated Floors', 'Ski Locker'],
      images: ['https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1000&q=80'],
      isAvailable: true,
    });

    hotel3.rooms = [room3_1._id];
    await hotel3.save();

    console.log('[Seeder] Creating sample completed booking & review...');
    const pastCheckIn = new Date();
    pastCheckIn.setDate(pastCheckIn.getDate() - 10);
    const pastCheckOut = new Date();
    pastCheckOut.setDate(pastCheckOut.getDate() - 7);

    const completedBooking = await Booking.create({
      userId: demoUser._id,
      hotelId: hotel1._id,
      roomId: room1_1._id,
      checkInDate: pastCheckIn,
      checkOutDate: pastCheckOut,
      guests: 2,
      numberOfNights: 3,
      pricePerNight: 450,
      totalPrice: 1350,
      status: 'completed',
      paymentStatus: 'paid',
    });

    await Review.create({
      userId: demoUser._id,
      hotelId: hotel1._id,
      bookingId: completedBooking._id,
      rating: 5,
      comment: 'An absolutely breathtaking stay! The Eiffel tower view from Suite 101 exceeded every expectation. Flawless service!',
    });

    console.log('[Seeder] Data seeding completed successfully!');
    console.log('----------------------------------------------------');
    console.log('Demo Credentials:');
    console.log('  Admin User: admin@hotel.com  / password: admin123');
    console.log('  Demo User:  user@hotel.com   / password: user123');
    console.log('----------------------------------------------------');
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder Error] ${error.message}`);
    process.exit(1);
  }
};

seedData();
