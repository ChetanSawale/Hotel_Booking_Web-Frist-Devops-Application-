import React, { useState } from 'react';
import { Camera, GlassWater, Music, Waves, Sparkles, BedDouble } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All Photos', icon: Camera },
  { id: 'suites', label: 'Suites & Interiors', icon: BedDouble },
  { id: 'bar', label: 'Open Bar & Dining', icon: GlassWater },
  { id: 'music', label: 'Music Room & Lounge', icon: Music },
  { id: 'pools', label: 'Infinity Pools & Ocean', icon: Waves },
  { id: 'spa', label: 'Spa & Wellness', icon: Sparkles },
];

const galleryItems = [
  {
    id: 1,
    title: 'Penthouse Oceanfront Suite',
    category: 'suites',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
    location: 'Malibu Resort',
    description: 'Master bedroom with teak balconies and panoramic Pacific views.',
  },
  {
    id: 2,
    title: 'Sunset Open Bar & Fire Pits',
    category: 'bar',
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80',
    location: 'Beachfront Lounge',
    description: 'Handcrafted signature cocktails served right along the water edge.',
  },
  {
    id: 3,
    title: 'Ocean Acoustic & Vinyl Music Lounge',
    category: 'music',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    location: 'Sound Sanctuary',
    description: 'Soundproof listening lounge with vintage vinyls and live acoustic sets.',
  },
  {
    id: 4,
    title: 'Clifftop Infinity Pool',
    category: 'pools',
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80',
    location: 'Amalfi Coast',
    description: 'Heated infinity ocean pool seamlessly blending into the horizon.',
  },
  {
    id: 5,
    title: 'Overwater Hydrotherapy Spa',
    category: 'spa',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
    location: 'Bora Bora Lagoon',
    description: 'Open-air massage cabanas with ocean breeze aromatherapy.',
  },
  {
    id: 6,
    title: 'Glass-Floor Overwater Villa',
    category: 'suites',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    location: 'Bora Bora Resort',
    description: 'Living room featuring glass floor viewing panels over coral reefs.',
  },
  {
    id: 7,
    title: 'Candlelight Beach Dinner',
    category: 'bar',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    location: 'Private Sands',
    description: 'Private 5-course gourmet seafood dining under starry beach skies.',
  },
  {
    id: 8,
    title: 'Private Yacht & Snorkeling Cruise',
    category: 'pools',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80',
    location: 'Marina Dock',
    description: 'Luxury catamaran charters with guided coral snorkeling.',
  },
];

const HotelGallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section style={{ padding: '5rem 0', backgroundColor: '#ffffff' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
          <div
            style={{
              display: 'inline-block',
              padding: '0.35rem 1rem',
              backgroundColor: '#e0f2fe',
              color: '#0284c7',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.75rem',
            }}
          >
            Inside The Hotel & Resort
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>
            A Visual Tour of Luxury & Experiences
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
            Explore our oceanfront suites, beachfront open bars, vinyl music rooms, and private overwater cabanas.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
            marginBottom: '3rem',
          }}
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.65rem 1.25rem',
                  borderRadius: '9999px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  border: '1px solid',
                  borderColor: isActive ? '#0284c7' : '#e2e8f0',
                  backgroundColor: isActive ? '#0284c7' : '#ffffff',
                  color: isActive ? '#ffffff' : '#475569',
                  boxShadow: isActive ? '0 4px 14px rgba(2, 132, 199, 0.25)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={16} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="glass-card animate-fade-in"
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.06)',
              }}
            >
              <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '0.75rem',
                    right: '0.75rem',
                    backgroundColor: 'rgba(15, 23, 42, 0.65)',
                    backdropFilter: 'blur(8px)',
                    color: '#ffffff',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                  }}
                >
                  {item.location}
                </div>
              </div>
              <div style={{ padding: '1.25rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.35rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5 }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotelGallery;
