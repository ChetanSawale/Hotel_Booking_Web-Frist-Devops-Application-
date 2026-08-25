import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, ArrowRight } from 'lucide-react';

const HotelCard = ({ hotel }) => {
  const { _id, name, location, images, rating, numReviews, amenities, rooms } = hotel;

  // Calculate starting price from room list
  const prices = rooms && rooms.length > 0 ? rooms.map((r) => r.pricePerNight) : [];
  const minPrice = prices.length > 0 ? Math.min(...prices) : null;

  const defaultImage = 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80';
  const displayImage = images && images.length > 0 ? images[0] : defaultImage;

  return (
    <div
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.06)',
      }}
    >
      {/* Hotel Image & Rating Overlay */}
      <div style={{ position: 'relative', width: '100%', height: '220px', overflow: 'hidden' }}>
        <img
          src={displayImage}
          alt={name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
        />
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(8px)',
          padding: '0.35rem 0.75rem',
          borderRadius: '9999px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        }}>
          <Star size={14} fill="#d97706" color="#d97706" />
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
            {rating > 0 ? rating.toFixed(1) : 'New'}
          </span>
          {numReviews > 0 && (
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>({numReviews})</span>
          )}
        </div>

        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          backgroundColor: '#0284c7',
          color: '#ffffff',
          padding: '0.3rem 0.75rem',
          borderRadius: '8px',
          fontSize: '0.75rem',
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem',
          boxShadow: '0 2px 8px rgba(2, 132, 199, 0.3)',
        }}>
          <MapPin size={12} /> {location?.city || 'Beachfront Resort'}, {location?.country || ''}
        </div>
      </div>

      {/* Hotel Content */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.4rem', color: '#0f172a', lineHeight: '1.3' }}>
            {name}
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>
            {location?.address}
          </p>

          {/* Amenities Pills */}
          {amenities && amenities.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
              {amenities.slice(0, 3).map((item, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.75rem',
                    backgroundColor: '#f1f5f9',
                    border: '1px solid #e2e8f0',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '6px',
                    color: '#475569',
                    fontWeight: 500,
                  }}
                >
                  {item}
                </span>
              ))}
              {amenities.length > 3 && (
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', alignSelf: 'center' }}>
                  +{amenities.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>

        {/* Pricing & CTA */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '1rem',
          borderTop: '1px solid #e2e8f0',
        }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>Starting from</span>
            {minPrice ? (
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.2rem' }}>
                <span style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-heading)' }}>
                  ${minPrice}
                </span>
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>/ night</span>
              </div>
            ) : (
              <span style={{ fontSize: '0.9rem', color: '#64748b' }}>Inquire for rates</span>
            )}
          </div>

          <Link
            to={`/hotels/${_id}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: '#0284c7',
              color: '#ffffff',
              padding: '0.55rem 1.1rem',
              borderRadius: '8px',
              fontSize: '0.875rem',
              fontWeight: 600,
              transition: 'all 0.2s ease',
              boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)',
            }}
          >
            <span>Details</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
