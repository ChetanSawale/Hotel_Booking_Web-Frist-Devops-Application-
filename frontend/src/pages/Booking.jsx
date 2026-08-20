import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Calendar, Users, DollarSign, CreditCard, ShieldCheck, CheckCircle2, AlertTriangle, ArrowLeft } from 'lucide-react';

const Booking = () => {
  const { roomId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [room, setRoom] = useState(null);
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form State
  const [checkInDate, setCheckInDate] = useState(searchParams.get('checkIn') || '');
  const [checkOutDate, setCheckOutDate] = useState(searchParams.get('checkOut') || '');
  const [guests, setGuests] = useState(Number(searchParams.get('guests')) || 1);

  // UI state
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(null);

  useEffect(() => {
    const fetchRoomAndHotel = async () => {
      try {
        // Find room details from API
        const res = await api.get('/hotels');
        if (res.success && res.data) {
          let foundRoom = null;
          let foundHotel = null;

          for (const h of res.data) {
            if (h.rooms && h.rooms.length > 0) {
              const r = h.rooms.find((rm) => rm._id === roomId);
              if (r) {
                foundRoom = r;
                foundHotel = h;
                break;
              }
            }
          }

          if (foundRoom && foundHotel) {
            setRoom(foundRoom);
            setHotel(foundHotel);
          } else {
            setErrorMessage('Selected room configuration not found');
          }
        }
      } catch (err) {
        setErrorMessage(err.message || 'Error fetching room details');
      } finally {
        setLoading(false);
      }
    };

    fetchRoomAndHotel();
  }, [roomId]);

  // Price Calculation
  const calculateNights = () => {
    if (!checkInDate || !checkOutDate) return 0;
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diff = end.getTime() - start.getTime();
    const nights = Math.ceil(diff / (1000 * 3600 * 24));
    return nights > 0 ? nights : 0;
  };

  const nights = calculateNights();
  const totalPrice = room ? nights * room.pricePerNight : 0;

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!checkInDate || !checkOutDate) {
      setErrorMessage('Please select both Check-In and Check-Out dates');
      return;
    }

    if (nights <= 0) {
      setErrorMessage('Check-Out date must be strictly after Check-In date');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/bookings', {
        roomId,
        checkInDate,
        checkOutDate,
        guests,
      });

      if (res.success && res.data) {
        setBookingSuccess(res.data);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Booking creation failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
        Preparing reservation checkout...
      </div>
    );
  }

  if (!room || !hotel) {
    return (
      <div className="container" style={{ padding: '6rem 0' }}>
        <div className="alert-error">{errorMessage || 'Room not found'}</div>
        <Link to="/hotels" className="btn-secondary"><ArrowLeft size={16} /> Return to Hotels</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '1000px' }}>
      <Link to={`/hotels/${hotel._id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to {hotel.name}
      </Link>

      <h1 style={{ fontSize: '2.2rem', marginBottom: '2rem' }}>Complete Your Reservation</h1>

      {errorMessage && <div className="alert-error"><AlertTriangle size={16} inline="true" /> {errorMessage}</div>}

      {/* Confirmation Modal Overlay */}
      {bookingSuccess ? (
        <div className="glass-panel animate-fade-in" style={{ padding: '3rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            <CheckCircle2 size={36} color="#10b981" />
          </div>

          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', color: '#6ee7b7' }}>Booking Confirmed!</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Your reservation and payment simulation have been processed cleanly.
          </p>

          <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'left', marginBottom: '2rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Hotel:</span>
              <strong style={{ color: '#fff' }}>{hotel.name}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Room:</span>
              <span>{room.roomNumber} ({room.roomType})</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Check-In:</span>
              <span>{new Date(checkInDate).toLocaleDateString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Check-Out:</span>
              <span>{new Date(checkOutDate).toLocaleDateString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Total Paid:</span>
              <strong style={{ color: '#fbbf24', fontSize: '1.1rem' }}>${bookingSuccess.totalPrice}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button onClick={() => navigate('/my-bookings')} className="btn-primary">
              View My Bookings
            </button>
            <button onClick={() => navigate('/hotels')} className="btn-secondary">
              Browse More Hotels
            </button>
          </div>
        </div>
      ) : (
        /* Reservation Breakdown & Payment Simulation */
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
        }}>
          {/* Left Column: Dates & Guest Form */}
          <form onSubmit={handleConfirmBooking} className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={20} color="var(--accent-primary)" /> Select Stay Dates
            </h3>

            <div className="form-group">
              <label>Check-In Date</label>
              <input
                type="date"
                className="form-control"
                required
                value={checkInDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setCheckInDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Check-Out Date</label>
              <input
                type="date"
                className="form-control"
                required
                value={checkOutDate}
                min={checkInDate || new Date().toISOString().split('T')[0]}
                onChange={(e) => setCheckOutDate(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label>Number of Guests</label>
              <select
                className="form-control"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
              >
                {[...Array(room.capacity)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} Guest{i > 0 ? 's' : ''} (Max {room.capacity})
                  </option>
                ))}
              </select>
            </div>

            <div style={{
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              padding: '1rem',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '1.5rem',
              fontSize: '0.85rem',
              color: '#a5b4fc',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <ShieldCheck size={18} /> Double-booking availability check will execute automatically on submission.
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', height: '48px', fontSize: '1rem' }}
            >
              <CreditCard size={18} /> {submitting ? 'Verifying & Confirming...' : `Pay $${totalPrice} & Confirm`}
            </button>
          </form>

          {/* Right Column: Order Summary */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>Summary breakdown</h3>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.5rem' }}>
              <img
                src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80'}
                alt={hotel.name}
                style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
              />
              <div>
                <h4 style={{ fontSize: '1.1rem' }}>{hotel.name}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{hotel.location?.city}, {hotel.location?.country}</p>
                <span className="badge badge-indigo" style={{ marginTop: '0.4rem' }}>{room.roomNumber} - {room.roomType}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Rate per night:</span>
                <span>${room.pricePerNight}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Duration:</span>
                <span>{nights} Night{nights !== 1 ? 's' : ''}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Guests:</span>
                <span>{guests}</span>
              </div>
            </div>

            <div style={{
              display: 'flex',
              justify: 'space-between',
              alignItems: 'center',
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '1rem',
            }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>Total Amount:</span>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fbbf24', fontFamily: 'var(--font-heading)' }}>
                ${totalPrice}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;
