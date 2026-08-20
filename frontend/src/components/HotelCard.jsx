import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Sparkles, ArrowRight } from 'lucide-react';

const HotelCard = ({ hotel }) => {
  const { _id, name, location, images, rating, numReviews, amenities, rooms } = hotel;

  // Calculate starting price from room list
  const prices = rooms && rooms.length > 0 ? rooms.map((r) => r.pricePerNight) : [];
  const minPrice = prices.length > 0 ? Math.min(...prices) : null;

  const defaultImage = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80';
  const displayImage = images && images.length > 0 ? images[0] : defaultImage;

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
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
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
        />
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          background: 'rgba(11, 15, 25, 0.75)',
          backdropFilter: 'blur(10px)',
          padding: '0.35rem 0.75rem',
          borderRadius: 'var(--radius-full)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem',
          border: '1px solid rgba(255, 255, 255, 0.15)',
        }}>
          <Star size={14} fill="#f59e0b" color="#f59e0b" />
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>
            {rating > 0 ? rating.toFixed(1) : 'New'}
          </span>
          {numReviews > 0 && (
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({numReviews})</span>
          )}
        </div>

        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          background: 'rgba(99, 102, 241, 0.85)',
          backdropFilter: 'blur(10px)',
          padding: '0.25rem 0.65rem',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem',
        }}>
          <MapPin size={12} /> {location?.city || 'Luxury Resort'}, {location?.country || ''}
        </div>
      </div>

      {/* Hotel Content */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', lineHeight: '1.3' }}>{name}</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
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
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    color: 'var(--text-muted)',
                  }}
                >
                  {item}
                </span>
              ))}
              {amenities.length > 3 && (
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', alignSelf: 'center' }}>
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
          borderTop: '1px solid var(--border-subtle)',
        }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Starting from</span>
            {minPrice ? (
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.2rem' }}>
                <span style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)', fontFamily: 'var(--font-heading)' }}>
                  ${minPrice}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/ night</span>
              </div>
            ) : (
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Contact for pricing</span>
            )}
          </div>

          <Link to={`/hotels/${_id}`} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            View Details <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
