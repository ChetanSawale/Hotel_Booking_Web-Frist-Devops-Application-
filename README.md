# Production-Grade Hotel Booking Web Application

A full-stack, production-grade **Hotel Booking Web Application** built with **Node.js, Express, MongoDB (Mongoose), and React (Vite)**.

## Key Features

- **Authentication & Authorization**: Secure JWT-based auth stored in `httpOnly` cookie or Bearer token header, with role-based access control (`user` vs `admin`).
- **Real-Time Availability & Double-Booking Prevention**: Date-overlap algorithm ensuring rooms cannot be double booked:
  $$\text{RequestedCheckIn} < \text{ExistingCheckOut} \quad \text{AND} \quad \text{RequestedCheckOut} > \text{ExistingCheckIn}$$
- **Multi-Criteria Search & Dynamic Filtering**: Filter by location/city, price range, star rating, guest count, room type, and luxury amenities.
- **Mock Payment Flow**: Instant booking confirmation and simulated payment handling.
- **User Booking Management & Reviews**: Manage bookings, cancel active reservations, and write verified reviews for completed stays (recalculates hotel average ratings).
- **Admin Dashboard & Analytics**: Aggregated business metrics (`totalHotels`, `totalRooms`, `totalUsers`, `totalBookings`, `confirmedBookings`, `cancelledBookings`, `totalRevenue`) plus CRUD for hotels & rooms, and booking status controls.
- **In-Memory Fallback DB**: Zero setup friction for testing — automatically falls back to `mongodb-memory-server` if local MongoDB instance is offline.

---

## Project Structure

```text
hotel-booking/
├── backend/
│   ├── src/
│   │   ├── config/       # Database configuration (Mongoose + Memory Server fallback)
│   │   ├── controllers/  # Express request handlers (Auth, Hotels, Rooms, Bookings, Reviews, Admin)
│   │   ├── models/       # Mongoose Schemas (User, Hotel, Room, Booking, Review)
│   │   ├── routes/       # API Route definitions
│   │   ├── middleware/   # Auth, Admin, Error handling middleware
│   │   ├── services/     # Business logic & availability algorithms
│   │   ├── utils/        # JWT helper utilities
│   │   ├── seed.js       # Database seeder with sample data & admin user
│   │   └── server.js     # Express server bootstrap
│   ├── .env.example
│   ├── package.json
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── components/   # UI Components (Navbar, SearchBar, HotelCard, RoomCard, ProtectedRoute, Footer)
│   │   ├── pages/        # Page Views (Home, Hotels, HotelDetails, Booking, Login, Register, Profile, MyBookings, AdminDashboard)
│   │   ├── services/     # Axios API service instance
│   │   ├── context/      # AuthContext state manager
│   │   ├── App.jsx       # Client routes configuration
│   │   └── main.jsx      # React app entrypoint
│   ├── .env.example
│   ├── package.json
│   └── Dockerfile
│
├── .gitignore
└── README.md
```

---

## Quick Start

### 1. Environment Setup

Copy `.env.example` templates to `.env` in both folders:

**Backend (`backend/.env`):**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/hotel_booking
JWT_SECRET=super_secret_hotel_jwt_key_2026
CLIENT_URL=http://localhost:5173
```

**Frontend (`frontend/.env`):**
```env
VITE_API_URL=http://localhost:5000/api
```

### 2. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Seed Database & Start Servers

```bash
# Seed sample luxury hotels, rooms & demo admin account
cd backend
npm run seed

# Start backend server (Runs on http://localhost:5000)
npm run dev

# Start frontend dev server (In a separate terminal, runs on http://localhost:5173)
cd frontend
npm run dev
```

### Demo Accounts Created by Seeder:
- **Admin**: `admin@hotel.com` / `admin123`
- **User**: `user@hotel.com` / `user123`

---

## Docker Deployment

Build and run using Docker:

```bash
# Backend container
cd backend
docker build -t hotel-backend .
docker run -p 5000:5000 --env-file .env hotel-backend

# Frontend container
cd frontend
docker build -t hotel-frontend .
docker run -p 5173:5173 hotel-frontend
```
