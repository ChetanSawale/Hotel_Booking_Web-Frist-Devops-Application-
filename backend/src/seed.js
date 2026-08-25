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

    console.log('[Seeder] Creating beachfront luxury resorts and rooms...');

    // Hotel 1: Azure Horizon Oceanfront Resort
    const hotel1 = await Hotel.create({
      name: 'Azure Horizon Oceanfront Resort & Spa',
      description: 'Experience pure coastal bliss along Malibu’s golden shores. Featuring overwater cabanas, an open beachfront cocktail bar, live acoustic music lounge, infinite turquoise ocean views, and holistic seaside spa treatments.',
      location: {
        city: 'Malibu',
        state: 'California',
        country: 'United States',
        address: '22800 Pacific Coast Hwy, Malibu, CA 90265',
      },
      images: [
        'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: [
        'Private Sandy Beach',
        'Beachfront Open Bar',
        'Vinyl Music Lounge',
        'Infinity Ocean Pool',
        'Overwater Spa',
        'Sunset Yacht Cruise',
        '24/7 Butler Service'
      ],
      rating: 4.9,
      numReviews: 24,
      rooms: [],
    });

    const room1_1 = await Room.create({
      hotelId: hotel1._id,
      roomNumber: 'Villa 101',
      roomType: 'Suite',
      pricePerNight: 550,
      capacity: 2,
      description: 'Opulent Oceanfront Villa featuring a private plunge pool, teakwood balcony overlooking the Pacific ocean waves, marble bathroom with rainfall shower, and 24/7 butler service.',
      amenities: ['Panoramic Ocean View', 'Private Plunge Pool', 'King Bed', 'Marble Spa Bath', 'Beach Lounge Access', 'Mini Bar'],
      images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80'],
      isAvailable: true,
    });

    const room1_2 = await Room.create({
      hotelId: hotel1._id,
      roomNumber: 'Bungalow 204',
      roomType: 'Deluxe',
      pricePerNight: 340,
      capacity: 2,
      description: 'Serene beach bungalow with floor-to-ceiling glass doors opening directly onto soft sands, hammocks, and open-air rainfall shower.',
      amenities: ['Direct Beach Access', 'Ocean Breeze Patio', 'Queen Bed', 'Outdoor Shower', 'High-Speed Wi-Fi'],
      images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'],
      isAvailable: true,
    });

    hotel1.rooms = [room1_1._id, room1_2._id];
    await hotel1.save();

    // Hotel 2: Coral Lagoon Overwater Sanctuary
    const hotel2 = await Hotel.create({
      name: 'Coral Lagoon Overwater Sanctuary',
      description: 'Nestled over crystal turquoise lagoons in Bora Bora. Walk out from your private glass-floor overwater villa into coral reef waters, enjoy beachfront fire pit music nights, open rum bars, and sunset cruises.',
      location: {
        city: 'Bora Bora',
        state: 'Leeward Islands',
        country: 'French Polynesia',
        address: 'Motu Tevairoa, Bora Bora 98730',
      },
      images: [
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: [
        'Overwater Glass-Floor Villas',
        'Beachside Open Bar & Grill',
        'Scuba Diving & Snorkeling',
        'Sunset Catamaran',
        'Lagoon Infinity Pool',
        'Acoustic Music Cabana'
      ],
      rating: 5.0,
      numReviews: 18,
      rooms: [],
    });

    const room2_1 = await Room.create({
      hotelId: hotel2._id,
      roomNumber: 'Overwater Villa 08',
      roomType: 'Suite',
      pricePerNight: 720,
      capacity: 4,
      description: 'Luxury overwater bungalow with glass floor viewing panel, direct ocean ladder into coral lagoon, private sun terrace, and outdoor infinity soaking tub.',
      amenities: ['Glass Viewing Floor', 'Private Sun Deck', 'Lagoon Ladder', 'Infinity Soaking Tub', 'Complimentary Champagne'],
      images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80'],
      isAvailable: true,
    });

    const room2_2 = await Room.create({
      hotelId: hotel2._id,
      roomNumber: 'Beach Haven 14',
      roomType: 'Family',
      pricePerNight: 480,
      capacity: 4,
      description: 'Spacious tropical beach villa surrounded by palm gardens and private beach access. Ideal for families and group luxury getaways.',
      amenities: ['Palm Garden Patio', 'Direct Beach Access', '2 Master Bedrooms', 'Outdoor Barbecue', 'Kayaks & Boards'],
      images: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80'],
      isAvailable: true,
    });

    hotel2.rooms = [room2_1._id, room2_2._id];
    await hotel2.save();

    // Hotel 3: Amalfi Cliffside Beach Club & Resort
    const hotel3 = await Hotel.create({
      name: 'Amalfi Cliffside Beach Club & Hotel',
      description: 'Perched on coastal cliffs of Positano overlooking the Tyrrhenian Sea. Featuring a private beach club, clifftop open cocktail bar, oceanfront music lounge, and Mediterranean seafood dining.',
      location: {
        city: 'Positano',
        state: 'Amalfi Coast',
        country: 'Italy',
        address: 'Via Cristoforo Colombo 30, 84017 Positano',
      },
      images: [
        'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: [
        'Cliffside Private Beach Club',
        'Sunset Aperitivo Open Bar',
        'Vinyl & Jazz Music Room',
        'Sea View Infinity Pool',
        'Yacht Charters'
      ],
      rating: 4.8,
      numReviews: 31,
      rooms: [],
    });

    const room3_1 = await Room.create({
      hotelId: hotel3._id,
      roomNumber: 'Cliff Suite 03',
      roomType: 'Deluxe',
      pricePerNight: 490,
      capacity: 2,
      description: 'Elegant Mediterranean suite carved into the coastline cliff face with panoramic terrace overlooking the blue ocean waters.',
      amenities: ['Cliffside Sea Terrace', 'King Bed', 'Jacuzzi Spa', 'Aperitivo Bar'],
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
      pricePerNight: 550,
      totalPrice: 1650,
      status: 'completed',
      paymentStatus: 'paid',
    });

    await Review.create({
      userId: demoUser._id,
      hotelId: hotel1._id,
      bookingId: completedBooking._id,
      rating: 5,
      comment: 'Unbelievable ocean getaway! The beachfront open bar and music lounge created unforgettable memories. We cannot wait to return!',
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
