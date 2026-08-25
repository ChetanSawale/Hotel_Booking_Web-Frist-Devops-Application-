import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import RoomCard from '../components/RoomCard';
import { Star, MapPin, Check, Sparkles, MessageSquare, BedDouble } from 'lucide-react';

const HotelDetails = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const [hotel, setHotel] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = searchParams.get('guests') || 1;

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchHotelAndReviews = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/hotels/${id}`);
        if (res.success && res.data) {
          setHotel(res.data);
          if (res.data.images && res.data.images.length > 0) {
            setActiveImage(res.data.images[0]);
          }
        }

        const reviewRes = await api.get(`/hotels/${id}/reviews`);
        if (reviewRes.success && reviewRes.data) {
          setReviews(reviewRes.data);
        }
      } catch (err) {
        setError(err.message || 'Failed to load hotel details');
      } finally {
        setLoading(false);
      }
    };

    fetchHotelAndReviews();
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center', color: '#64748b', fontSize: '1.1rem' }}>
        Loading beachfront resort details...
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="container" style={{ padding: '6rem 0' }}>
        <div className="alert-error">{error || 'Hotel not found'}</div>
      </div>
    );
  }

  const defaultImage = 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80';
  const heroImage = activeImage || (hotel.images && hotel.images[0]) || defaultImage;

  return (
    <div className="theme-booking" style={{ backgroundColor: '#f8fafc', minHeight: '100vh', padding: '3rem 0' }}>
      <div className="container">
        {/* Header Info */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a' }}>{hotel.name}</h1>
            <div className="badge badge-gold" style={{ padding: '0.35rem 0.85rem' }}>
              <Star size={16} fill="#d97706" color="#d97706" />
              <span style={{ fontWeight: 700 }}>{hotel.rating > 0 ? hotel.rating.toFixed(1) : 'New'}</span>
              <span>({hotel.numReviews} Reviews)</span>
            </div>
          </div>

          <p style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '1rem' }}>
            <MapPin size={18} color="#0284c7" />
            {hotel.location?.address}, {hotel.location?.city}, {hotel.location?.country}
          </p>
        </div>

        {/* Image Gallery */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ height: '420px', borderRadius: '16px', overflow: 'hidden', marginBottom: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px -2px rgba(15,23,42,0.08)' }}>
            <img
              src={heroImage}
              alt={hotel.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {hotel.images && hotel.images.length > 1 && (
            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto' }}>
              {hotel.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Gallery ${idx}`}
                  onClick={() => setActiveImage(img)}
                  style={{
                    width: '120px',
                    height: '80px',
                    borderRadius: '10px',
                    objectFit: 'cover',
                    cursor: 'pointer',
                    border: activeImage === img ? '3px solid #0284c7' : '1px solid #cbd5e1',
                    opacity: activeImage === img ? 1 : 0.65,
                    transition: 'all 0.2s',
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Overview & Amenities */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem',
          marginBottom: '4rem',
        }}>
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>Property Overview</h2>
            <p style={{ color: '#475569', lineHeight: '1.7', fontSize: '1rem', whiteSpace: 'pre-line' }}>
              {hotel.description}
            </p>
          </div>

          <div
            className="glass-panel"
            style={{
              padding: '1.75rem',
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 20px -2px rgba(15,23,42,0.06)',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={20} color="#d97706" /> Resort Highlights
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
              {hotel.amenities?.map((amenity, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#0f172a', fontWeight: 500 }}>
                  <div style={{ backgroundColor: '#dcfce7', padding: '0.3rem', borderRadius: '6px', display: 'flex' }}>
                    <Check size={14} color="#16a34a" />
                  </div>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Available Rooms Section */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <BedDouble size={24} color="#0284c7" />
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a' }}>Available Suites & Villas</h2>
          </div>

          {hotel.rooms && hotel.rooms.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {hotel.rooms.map((room) => (
                <RoomCard
                  key={room._id}
                  room={room}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  guests={guests}
                />
              ))}
            </div>
          ) : (
            <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center', color: '#64748b', backgroundColor: '#ffffff', borderRadius: '16px' }}>
              No room listings registered for this property yet.
            </div>
          )}
        </div>

        {/* Verified Reviews Section */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <MessageSquare size={24} color="#d97706" />
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a' }}>Verified Guest Reviews</h2>
          </div>

          {reviews.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {reviews.map((rev) => (
                <div
                  key={rev._id}
                  className="glass-panel"
                  style={{
                    padding: '1.5rem',
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 20px -2px rgba(15,23,42,0.06)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '1rem', color: '#0f172a' }}>{rev.userId?.name || 'Verified Guest'}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={14} fill="#d97706" color="#d97706" />
                      ))}
                    </div>
                  </div>

                  <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: '1.5', fontStyle: 'italic' }}>
                    "{rev.comment}"
                  </p>

                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block', marginTop: '0.75rem' }}>
                    Posted on {new Date(rev.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center', color: '#64748b', backgroundColor: '#ffffff', borderRadius: '16px' }}>
              No reviews published yet for this property.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
