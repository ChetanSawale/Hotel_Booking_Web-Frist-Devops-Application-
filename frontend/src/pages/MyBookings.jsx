import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Calendar, MapPin, AlertCircle, XCircle, Star, MessageSquare, CheckCircle, RefreshCw } from 'lucide-react';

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
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '0.4rem' }}>My Reservations</h1>
          <p style={{ color: 'var(--text-muted)' }}>View upcoming stays, manage cancellations, and leave reviews</p>
        </div>

        <button onClick={fetchBookings} className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          Loading your reservations...
        </div>
      ) : bookings.length === 0 ? (
        <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center' }}>
          <Calendar size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
          <h3>No Reservations Found</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            You haven't booked any hotel rooms yet.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {bookings.map((booking) => {
            const hotel = booking.hotelId || {};
            const room = booking.roomId || {};

            return (
              <div key={booking._id} className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '1.5rem',
                  alignItems: 'center',
                }}>
                  {/* Left Column: Image & Hotel Details */}
                  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                    <img
                      src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80'}
                      alt={hotel.name}
                      style={{ width: '90px', height: '90px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                        <h3 style={{ fontSize: '1.2rem' }}>{hotel.name || 'Hotel'}</h3>
                        {getStatusBadge(booking.status)}
                      </div>

                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.4rem' }}>
                        <MapPin size={14} color="var(--accent-primary)" /> {hotel.location?.city}, {hotel.location?.country}
                      </p>

                      <span style={{ fontSize: '0.85rem', color: '#a5b4fc', fontWeight: 600 }}>
                        {room.roomNumber} ({room.roomType}) • {booking.guests} Guests
                      </span>
                    </div>
                  </div>

                  {/* Middle Column: Dates & Pricing */}
                  <div style={{ borderLeft: '1px solid var(--border-subtle)', paddingLeft: '1.5rem' }}>
                    <div style={{ fontSize: '0.875rem', marginBottom: '0.3rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Check-In: </span>
                      <strong>{new Date(booking.checkInDate).toLocaleDateString()}</strong>
                    </div>
                    <div style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Check-Out: </span>
                      <strong>{new Date(booking.checkOutDate).toLocaleDateString()}</strong>
                    </div>
                    <div style={{ fontSize: '0.9rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Total Amount: </span>
                      <strong style={{ color: '#fbbf24', fontSize: '1.1rem' }}>${booking.totalPrice}</strong>
                    </div>
                  </div>

                  {/* Right Column: Actions */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-end', justifyContent: 'center' }}>
                    {booking.status === 'confirmed' && (
                      <button
                        onClick={() => handleCancelBooking(booking._id)}
                        disabled={cancellingId === booking._id}
                        className="btn-danger"
                        style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                      >
                        <XCircle size={16} /> {cancellingId === booking._id ? 'Cancelling...' : 'Cancel Reservation'}
                      </button>
                    )}

                    {(booking.status === 'completed' || new Date(booking.checkOutDate) < new Date()) && booking.status !== 'cancelled' && (
                      <button
                        onClick={() => handleOpenReviewModal(booking)}
                        className="btn-secondary"
                        style={{ fontSize: '0.85rem', color: '#fbbf24', borderColor: 'rgba(245, 158, 11, 0.4)' }}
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
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(10px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
        }}>
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Write Hotel Review</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Share your verified stay experience for {activeReviewBooking.hotelId?.name}
            </p>

            {reviewMsg.error && <div className="alert-error">{reviewMsg.error}</div>}
            {reviewMsg.success && <div className="alert-success">{reviewMsg.success}</div>}

            <form onSubmit={handleReviewSubmit}>
              <div className="form-group">
                <label>Rating (1 to 5 Stars)</label>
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
                      <Star size={28} fill={rating >= star ? '#f59e0b' : 'none'} color="#f59e0b" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label>Review Comment</label>
                <textarea
                  rows="4"
                  className="form-control"
                  required
                  placeholder="Describe your stay, service quality, room comfort, and amenities..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setActiveReviewBooking(null)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={reviewSubmitting}
                  className="btn-primary"
                >
                  {reviewSubmitting ? 'Publishing...' : 'Publish Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
