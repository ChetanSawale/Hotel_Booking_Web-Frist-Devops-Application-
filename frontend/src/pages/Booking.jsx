import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { Calendar, CreditCard, ShieldCheck, CheckCircle2, AlertTriangle, ArrowLeft } from 'lucide-react';

const Booking = () => {
  const { roomId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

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
    window.scrollTo(0, 0);
    const fetchRoomAndHotel = async () => {
      try {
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
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center', color: '#64748b', fontSize: '1.1rem' }}>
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
    <div className="theme-booking" style={{ backgroundColor: '#e0e7ff', minHeight: '100vh', padding: '3rem 0' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        <Link to={`/hotels/${hotel._id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#4338ca', fontWeight: 600, marginBottom: '1.5rem' }}>
          <ArrowLeft size={16} /> Back to {hotel.name}
        </Link>

        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', marginBottom: '2rem' }}>Complete Your Beach Villa Booking</h1>

        {errorMessage && <div className="alert-error"><AlertTriangle size={16} style={{ display: 'inline', marginRight: '0.5rem' }} /> {errorMessage}</div>}

        {/* Confirmation Modal Overlay */}
        {bookingSuccess ? (
          <div
            className="glass-panel animate-fade-in"
            style={{
              padding: '3rem',
              textAlign: 'center',
              maxWidth: '600px',
              margin: '0 auto',
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              border: '1px solid #c7d2fe',
              boxShadow: '0 10px 30px rgba(67, 56, 202, 0.15)',
            }}
          >
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
              <CheckCircle2 size={36} color="#16a34a" />
            </div>

            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem', color: '#0f172a' }}>Reservation Confirmed!</h2>
            <p style={{ color: '#64748b', marginBottom: '2rem' }}>
              Your villa reservation and payment simulation have been processed cleanly.
            </p>

            <div style={{ padding: '1.25rem', textAlign: 'left', marginBottom: '2rem', fontSize: '0.9rem', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: '#64748b' }}>Resort:</span>
                <strong style={{ color: '#0f172a' }}>{hotel.name}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: '#64748b' }}>Suite:</span>
                <span style={{ color: '#0f172a', fontWeight: 600 }}>{room.roomNumber} ({room.roomType})</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: '#64748b' }}>Check-In:</span>
                <span style={{ color: '#0f172a' }}>{new Date(checkInDate).toLocaleDateString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: '#64748b' }}>Check-Out:</span>
                <span style={{ color: '#0f172a' }}>{new Date(checkOutDate).toLocaleDateString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #e2e8f0', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
                <span style={{ color: '#0f172a', fontWeight: 700 }}>Total Amount Paid:</span>
                <strong style={{ color: '#4338ca', fontSize: '1.15rem', fontWeight: 800 }}>${bookingSuccess.totalPrice}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button onClick={() => navigate('/my-bookings')} className="btn-primary" style={{ backgroundColor: '#4338ca', borderRadius: '10px' }}>
                View My Bookings
              </button>
              <button onClick={() => navigate('/hotels')} className="btn-secondary" style={{ borderRadius: '10px' }}>
                Browse More Resorts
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
            <form
              onSubmit={handleConfirmBooking}
              className="glass-panel"
              style={{
                padding: '2rem',
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #c7d2fe',
                boxShadow: '0 4px 20px -2px rgba(67, 56, 202, 0.08)',
              }}
            >
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={20} color="#4338ca" /> Select Stay Dates
              </h3>

              <div className="form-group">
                <label style={{ fontWeight: 600, color: '#0f172a' }}>Check-In Date</label>
                <input
                  type="date"
                  className="form-control"
                  required
                  value={checkInDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
                />
              </div>

              <div className="form-group">
                <label style={{ fontWeight: 600, color: '#0f172a' }}>Check-Out Date</label>
                <input
                  type="date"
                  className="form-control"
                  required
                  value={checkOutDate}
                  min={checkInDate || new Date().toISOString().split('T')[0]}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label style={{ fontWeight: 600, color: '#0f172a' }}>Number of Guests</label>
                <select
                  className="form-control"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
                >
                  {[...Array(room.capacity)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} Guest{i > 0 ? 's' : ''} (Max {room.capacity})
                    </option>
                  ))}
                </select>
              </div>

              <div style={{
                backgroundColor: '#e0e7ff',
                border: '1px solid #c7d2fe',
                padding: '1rem',
                borderRadius: '10px',
                marginBottom: '1.5rem',
                fontSize: '0.85rem',
                color: '#3730a3',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                <ShieldCheck size={18} color="#4338ca" /> Automated availability validation executes in real-time.
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  height: '48px',
                  fontSize: '1rem',
                  backgroundColor: '#4338ca',
                  borderRadius: '10px',
                }}
              >
                <CreditCard size={18} /> {submitting ? 'Verifying & Confirming...' : `Pay $${totalPrice} & Confirm Stay`}
              </button>
            </form>

            {/* Right Column: Order Summary */}
            <div
              className="glass-panel"
              style={{
                padding: '2rem',
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #c7d2fe',
                boxShadow: '0 4px 20px -2px rgba(67, 56, 202, 0.08)',
              }}
            >
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem' }}>Reservation Summary</h3>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1.5rem' }}>
                <img
                  src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=400&q=80'}
                  alt={hotel.name}
                  style={{ width: '80px', height: '80px', borderRadius: '10px', objectFit: 'cover' }}
                />
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{hotel.name}</h4>
                  <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{hotel.location?.city}, {hotel.location?.country}</p>
                  <span className="badge badge-indigo" style={{ marginTop: '0.4rem' }}>{room.roomNumber} - {room.roomType}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Rate per night:</span>
                  <span style={{ fontWeight: 600, color: '#0f172a' }}>${room.pricePerNight}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Duration:</span>
                  <span style={{ fontWeight: 600, color: '#0f172a' }}>{nights} Night{nights !== 1 ? 's' : ''}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Guests:</span>
                  <span style={{ fontWeight: 600, color: '#0f172a' }}>{guests}</span>
                </div>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid #e2e8f0',
                paddingTop: '1rem',
              }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>Total Amount:</span>
                <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#4338ca', fontFamily: 'var(--font-heading)' }}>
                  ${totalPrice}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
