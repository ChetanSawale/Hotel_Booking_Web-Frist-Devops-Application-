import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Bed, Check, Calendar } from 'lucide-react';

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
    <div
      className="glass-card"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        padding: '1.25rem',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.06)',
      }}
    >
      {/* Room Image */}
      <div style={{ position: 'relative', height: '190px', borderRadius: '12px', overflow: 'hidden' }}>
        <img
          src={displayImage}
          alt={roomNumber}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(8px)',
          padding: '0.25rem 0.65rem',
          borderRadius: '9999px',
          fontSize: '0.75rem',
          fontWeight: 700,
          color: '#0284c7',
          border: '1px solid #e2e8f0',
        }}>
          {roomType}
        </div>
      </div>

      {/* Room Overview */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
          <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>{roomNumber}</h4>
          <span className={`badge ${isAvailable ? 'badge-success' : 'badge-danger'}`}>
            {isAvailable ? 'Available' : 'Booked'}
          </span>
        </div>

        <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.8rem', lineHeight: '1.5' }}>
          {description || `${roomType} ocean suite featuring private balcony and luxury resort amenities.`}
        </p>

        {/* Room Specs */}
        <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.85rem', color: '#475569', marginBottom: '0.8rem', fontWeight: 500 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Users size={16} color="#0284c7" />
            <span>Max {capacity} Guests</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Bed size={16} color="#0284c7" />
            <span>{roomType} Setup</span>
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
                  gap: '0.25rem',
                  color: '#475569',
                  backgroundColor: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  padding: '0.15rem 0.55rem',
                  borderRadius: '6px',
                  fontWeight: 500,
                }}
              >
                <Check size={12} color="#16a34a" /> {item}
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
        borderLeft: '1px solid #e2e8f0',
        paddingLeft: '1.5rem',
      }}>
        <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
          <span style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-heading)' }}>
            ${pricePerNight}
          </span>
          <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'block' }}>per night</span>
        </div>

        <button
          onClick={handleBookNow}
          disabled={!isAvailable}
          className="btn-primary"
          style={{
            width: '100%',
            justifyContent: 'center',
            backgroundColor: isAvailable ? '#0284c7' : '#94a3b8',
            borderRadius: '10px',
            opacity: isAvailable ? 1 : 0.6,
            cursor: isAvailable ? 'pointer' : 'not-allowed',
            padding: '0.65rem 1.25rem',
          }}
        >
          <Calendar size={16} /> Reserve Room
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
