import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Calendar, MapPin, XCircle, Star, MessageSquare, RefreshCw } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState(null);

  // Review Modal state
  const [activeReviewBooking, setActiveReviewBooking] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMsg, setReviewMsg] = useState({ error: '', success: '' });

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings/my-bookings');
      if (res.success && res.data) {
        setBookings(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch your bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchBookings();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setCancellingId(bookingId);
    try {
      const res = await api.patch(`/bookings/${bookingId}/cancel`);
      if (res.success) {
        fetchBookings();
      }
    } catch (err) {
      alert(err.message || 'Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  const handleOpenReviewModal = (booking) => {
    setActiveReviewBooking(booking);
    setRating(5);
    setComment('');
    setReviewMsg({ error: '', success: '' });
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewMsg({ error: '', success: '' });
    setReviewSubmitting(true);

    try {
      const res = await api.post('/reviews', {
        hotelId: activeReviewBooking.hotelId._id,
        bookingId: activeReviewBooking._id,
        rating,
        comment,
      });

      if (res.success) {
        setReviewMsg({ error: '', success: 'Thank you! Your review has been published.' });
        setTimeout(() => {
          setActiveReviewBooking(null);
          fetchBookings();
        }, 1500);
      }
    } catch (err) {
      setReviewMsg({ error: err.message || 'Failed to submit review', success: '' });
    } finally {
      setReviewSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return <span className="badge badge-indigo">Confirmed</span>;
      case 'completed':
        return <span className="badge badge-success">Completed Stay</span>;
      case 'cancelled':
        return <span className="badge badge-danger">Cancelled</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="theme-profile" style={{ backgroundColor: '#f0fdf4', minHeight: '100vh', padding: '3rem 0' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.4rem' }}>My Reservations</h1>
            <p style={{ color: '#64748b', fontSize: '1.05rem' }}>View upcoming beach stays, manage cancellations, and leave reviews</p>
          </div>

          <button onClick={fetchBookings} className="btn-secondary" style={{ padding: '0.6rem 1.2rem', borderRadius: '10px' }}>
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {error && <div className="alert-error">{error}</div>}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b', fontSize: '1.1rem' }}>
            Loading your reservations...
          </div>
        ) : bookings.length === 0 ? (
          <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #bbf7d0' }}>
            <Calendar size={48} color="#16a34a" style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: '#0f172a' }}>No Reservations Found</h3>
            <p style={{ color: '#64748b', marginTop: '0.5rem' }}>
              You haven't booked any beachfront rooms or villas yet.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {bookings.map((booking) => {
              const hotel = booking.hotelId || {};
              const room = booking.roomId || {};

              return (
                <div
                  key={booking._id}
                  className="glass-card"
                  style={{
                    padding: '1.5rem',
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '1px solid #bbf7d0',
                    boxShadow: '0 4px 20px -2px rgba(22, 163, 74, 0.08)',
                  }}
                >
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '1.5rem',
                    alignItems: 'center',
                  }}>
                    {/* Left Column: Image & Hotel Details */}
                    <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                      <img
                        src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=400&q=80'}
                        alt={hotel.name}
                        style={{ width: '90px', height: '90px', borderRadius: '12px', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>{hotel.name || 'Resort'}</h3>
                          {getStatusBadge(booking.status)}
                        </div>

                        <p style={{ fontSize: '0.85rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.4rem' }}>
                          <MapPin size={14} color="#16a34a" /> {hotel.location?.city}, {hotel.location?.country}
                        </p>

                        <span style={{ fontSize: '0.85rem', color: '#16a34a', fontWeight: 700 }}>
                          {room.roomNumber} ({room.roomType}) • {booking.guests} Guests
                        </span>
                      </div>
                    </div>

                    {/* Middle Column: Dates & Pricing */}
                    <div style={{ borderLeft: '1px solid #e2e8f0', paddingLeft: '1.5rem' }}>
                      <div style={{ fontSize: '0.875rem', marginBottom: '0.3rem' }}>
                        <span style={{ color: '#64748b' }}>Check-In: </span>
                        <strong style={{ color: '#0f172a' }}>{new Date(booking.checkInDate).toLocaleDateString()}</strong>
                      </div>
                      <div style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        <span style={{ color: '#64748b' }}>Check-Out: </span>
                        <strong style={{ color: '#0f172a' }}>{new Date(booking.checkOutDate).toLocaleDateString()}</strong>
                      </div>
                      <div style={{ fontSize: '0.9rem' }}>
                        <span style={{ color: '#64748b' }}>Total Amount: </span>
                        <strong style={{ color: '#16a34a', fontSize: '1.15rem', fontWeight: 800 }}>${booking.totalPrice}</strong>
                      </div>
                    </div>

                    {/* Right Column: Actions */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-end', justifyContent: 'center' }}>
                      {booking.status === 'confirmed' && (
                        <button
                          onClick={() => handleCancelBooking(booking._id)}
                          disabled={cancellingId === booking._id}
                          className="btn-danger"
                          style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', borderRadius: '8px' }}
                        >
                          <XCircle size={16} /> {cancellingId === booking._id ? 'Cancelling...' : 'Cancel Reservation'}
                        </button>
                      )}

                      {(booking.status === 'completed' || new Date(booking.checkOutDate) < new Date()) && booking.status !== 'cancelled' && (
                        <button
                          onClick={() => handleOpenReviewModal(booking)}
                          className="btn-secondary"
                          style={{ fontSize: '0.85rem', color: '#d97706', borderColor: '#fde68a', backgroundColor: '#fef3c7', borderRadius: '8px', fontWeight: 600 }}
                        >
                          <MessageSquare size={16} /> Write Review
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Write Review Modal */}
        {activeReviewBooking && (
          <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(8px)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}>
            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '2rem', backgroundColor: '#ffffff', borderRadius: '20px' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>Write Hotel Review</h2>
              <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Share your stay experience for {activeReviewBooking.hotelId?.name}
              </p>

              {reviewMsg.error && <div className="alert-error">{reviewMsg.error}</div>}
              {reviewMsg.success && <div className="alert-success">{reviewMsg.success}</div>}

              <form onSubmit={handleReviewSubmit}>
                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Rating (1 to 5 Stars)</label>
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.3rem' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          transform: rating >= star ? 'scale(1.1)' : 'scale(1.0)',
                          transition: 'all 0.1s',
                        }}
                      >
                        <Star size={28} fill={rating >= star ? '#d97706' : 'none'} color="#d97706" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Review Comment</label>
                  <textarea
                    rows="4"
                    className="form-control"
                    required
                    placeholder="Describe your stay, beachfront bar quality, room comfort, and service..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => setActiveReviewBooking(null)}
                    className="btn-secondary"
                    style={{ borderRadius: '8px' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={reviewSubmitting}
                    className="btn-primary"
                    style={{ backgroundColor: '#16a34a', borderRadius: '8px' }}
                  >
                    {reviewSubmitting ? 'Publishing...' : 'Publish Review'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
