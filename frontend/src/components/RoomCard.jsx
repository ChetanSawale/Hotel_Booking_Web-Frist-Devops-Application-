import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Bed, Check, Sparkles, Calendar, DollarSign } from 'lucide-react';

const RoomCard = ({ room, checkIn = '', checkOut = '', guests = 1 }) => {
  const navigate = useNavigate();
  const { _id, roomNumber, roomType, pricePerNight, capacity, description, amenities, images, isAvailable } = room;

  const defaultImage = 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80';
  const displayImage = images && images.length > 0 ? images[0] : defaultImage;

  const handleBookNow = () => {
    const params = new URLSearchParams();
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests.toString());

    navigate(`/booking/${_id}?${params.toString()}`);
  };

  return (
    <div className="glass-card" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '1.5rem',
      padding: '1.25rem',
      alignItems: 'center',
    }}>
      {/* Room Image */}
      <div style={{ position: 'relative', height: '180px', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
        <img
          src={displayImage}
          alt={roomNumber}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          background: 'rgba(11, 15, 25, 0.8)',
          backdropFilter: 'blur(8px)',
          padding: '0.2rem 0.6rem',
          borderRadius: 'var(--radius-full)',
          fontSize: '0.75rem',
          fontWeight: 700,
          color: '#a5b4fc',
        }}>
          {roomType}
        </div>
      </div>

      {/* Room Overview */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
          <h4 style={{ fontSize: '1.15rem' }}>{roomNumber}</h4>
          <span className={`badge ${isAvailable ? 'badge-success' : 'badge-danger'}`}>
            {isAvailable ? 'Available' : 'Unavailable'}
          </span>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.8rem', lineHeight: '1.4' }}>
          {description || `${roomType} accommodation with high-end luxury amenities and premium furnishings.`}
        </p>

        {/* Room Specs */}
        <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Users size={16} color="var(--accent-primary)" />
            <span>Max {capacity} Guests</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Bed size={16} color="var(--accent-primary)" />
            <span>{roomType} Bedding</span>
          </div>
        </div>

        {/* Amenities List */}
        {amenities && amenities.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {amenities.map((item, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.2rem',
                  color: '#d1d5db',
                  background: 'rgba(255, 255, 255, 0.04)',
                  padding: '0.15rem 0.5rem',
                  borderRadius: '4px',
                }}
              >
                <Check size={12} color="#10b981" /> {item}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Pricing & CTA Column */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        justifyContent: 'center',
        borderLeft: '1px solid var(--border-subtle)',
        paddingLeft: '1.5rem',
      }}>
        <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
          <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-main)', fontFamily: 'var(--font-heading)' }}>
            ${pricePerNight}
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block' }}>per night</span>
        </div>

        <button
          onClick={handleBookNow}
          disabled={!isAvailable}
          className="btn-primary"
          style={{
            width: '100%',
            justifyContent: 'center',
            opacity: isAvailable ? 1 : 0.5,
            cursor: isAvailable ? 'pointer' : 'not-allowed',
          }}
        >
          <Calendar size={16} /> Reserve Room
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
