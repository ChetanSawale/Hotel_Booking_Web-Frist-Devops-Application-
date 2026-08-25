import React, { useState, useEffect } from 'react';
import { GlassWater, Music, Compass, Waves, Sparkles, Flame, Clock, Users, Calendar, CheckCircle2, ChevronRight, X } from 'lucide-react';

const experienceList = [
  {
    id: 'open-bar',
    title: 'Beachfront Open Bar & Sunset Lounge',
    category: 'bar',
    badge: 'Signature Experience',
    subtitle: 'Unlimited Handcrafted Cocktails & Seaside Fire Pits',
    description: 'Sip masterfully crafted tropical cocktails, fine vintage wines, and artisanal spirits right by the ocean waves. Enjoy comfy plush daybeds, sunset DJ sets, and evening beachside fire pit gatherings.',
    highlights: [
      'Unlimited open bar access for resort guests',
      'Award-winning mixologists & custom drink menus',
      'Daily sunset fire pit gatherings with ocean lounge beats',
      'Private beach cabanas with direct beverage service',
    ],
    timing: '12:00 PM - 1:00 AM Daily',
    capacity: 'Open for all resort guests',
    price: 'Included for Guests / $75 Non-Guests',
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=80',
    icon: GlassWater,
  },
  {
    id: 'music-room',
    title: 'Ocean Acoustic & Vinyl Music Room',
    category: 'music',
    badge: 'Popular Vibes',
    subtitle: 'Acoustic Beach Sessions & Hi-Fi Vinyl Lounge',
    description: 'An intimate sound sanctuary right on the shore. Features a curated library of over 3,000 vintage vinyl records, custom analog McIntosh sound system, and nightly acoustic guitar sessions under the palms.',
    highlights: [
      'Hi-Fi analog vinyl listening station & headphones',
      'Nightly acoustic guitar & saxophone live performances',
      'Private soundproof jam studio for musician guests',
      'Crafted cocktail & malt whiskey pairings',
    ],
    timing: '5:00 PM - 12:00 AM Daily',
    capacity: 'Up to 30 guests / Reservations recommended',
    price: 'Complimentary Access',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80',
    icon: Music,
  },
  {
    id: 'yacht-cruise',
    title: 'Private Yacht & Catamaran Sunset Cruise',
    category: 'adventure',
    badge: 'Exclusive',
    subtitle: 'Champagne, Dolphin Watching & Coral Reef Snorkeling',
    description: 'Board our luxury 60ft catamaran for a sunset voyage along the coastline. Includes endless champagne, fresh oysters, dolphin watching, and guided snorkeling over vibrant marine reefs.',
    highlights: [
      '2-hour guided coastal catamaran voyage',
      'Free-flowing Moët & Chandon champagne & fresh seafood',
      'High-grade snorkeling gear & underwater photo service',
      'Breathtaking open ocean sunset views',
    ],
    timing: '4:30 PM - 6:30 PM (Mon, Wed, Fri, Sat)',
    capacity: 'Max 12 guests per voyage',
    price: '$180 per person',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80',
    icon: Compass,
  },
  {
    id: 'water-sports',
    title: 'Ocean Water Sports & Reef Diving',
    category: 'adventure',
    badge: 'Thill & Action',
    subtitle: 'Jet Skis, Stand-Up Paddleboarding & Scuba Tours',
    description: 'Gear up for aquatic adrenaline or serene ocean exploration. From high-speed Yamaha jet skis to transparent paddleboards and certified PADI scuba diving tours through coral gardens.',
    highlights: [
      'High-speed jet ski rentals & safety instructions',
      'Transparent glass-bottom kayaks & paddleboards',
      'PADI certified coral reef scuba diving tours',
      'Professional underwater GoPro photography included',
    ],
    timing: '8:00 AM - 5:00 PM Daily',
    capacity: 'Individual & Private Group Bookings',
    price: 'From $45 / hour',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    icon: Waves,
  },
  {
    id: 'overwater-spa',
    title: 'Seaside Spa & Zen Hydrotherapy',
    category: 'spa',
    badge: 'Relaxation',
    subtitle: 'Overwater Cabana Massages & Mineral Baths',
    description: 'Rejuvenate your body and mind in overwater treatment cabanas where ocean waves create natural white noise. Indulge in hot stone ocean massages, sea salt scrubs, and mineral hydrotherapy.',
    highlights: [
      'Overwater treatment rooms with glass ocean viewing floors',
      'Deep tissue, Swedish, and hot stone beach massages',
      'Organic ocean sea salt scrubs & facial treatments',
      'Sunset oceanfront yoga & meditation classes',
    ],
    timing: '9:00 AM - 8:00 PM Daily',
    capacity: 'Single & Couples Cabanas Available',
    price: 'From $120 / session',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80',
    icon: Sparkles,
  },
  {
    id: 'beach-dinner',
    title: 'Private Candlelight Beach Dining',
    category: 'bar',
    badge: 'Romantic',
    subtitle: '5-Course Gourmet Dinner Under the Stars',
    description: 'Experience romantic dining at its finest with a private table set right on the water edge, surrounded by tiki torches, fresh tropical floral arrangements, and a personal chef.',
    highlights: [
      'Tailored 5-course gourmet seafood or steak tasting menu',
      'Personal executive chef & sommelier service',
      'Tiki torch setup & live acoustic musician option',
      'Complimentary bottle of fine vintage wine',
    ],
    timing: '7:00 PM - 10:00 PM (Requires 24h notice)',
    capacity: 'Exclusive to 1 couple or private group per setup',
    price: '$290 per setup',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    icon: Flame,
  },
];

const Experiences = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedExp, setSelectedExp] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredExperiences = activeCategory === 'all'
    ? experienceList
    : experienceList.filter((item) => item.category === activeCategory);

  const handleBookExp = (e) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedExp(null);
    }, 2500);
  };

  return (
    <div className="theme-experiences" style={{ backgroundColor: '#fff7ed', minHeight: '100vh', paddingBottom: '5rem' }}>
      {/* Header Banner */}
      <section
        style={{
          position: 'relative',
          padding: '6rem 0 5rem 0',
          backgroundImage: 'linear-gradient(to right, rgba(194, 65, 12, 0.9) 0%, rgba(234, 88, 12, 0.8) 100%), url(https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#ffffff',
        }}
      >
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              padding: '0.4rem 1.25rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1.25rem',
              border: '1px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            <GlassWater size={18} />
            <span>Curated Beachfront Lifestyle</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 800, marginBottom: '1rem', color: '#ffffff' }}>
            Unforgettable Resort Experiences
          </h1>

          <p style={{ fontSize: '1.2rem', color: '#ffedd5', lineHeight: 1.6 }}>
            From unlimited beachfront open bar access and acoustic vinyl sound rooms to private sunset catamaran cruises and overwater zen spas.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section style={{ marginTop: '-2rem', position: 'relative', zIndex: 10 }}>
        <div className="container">
          <div
            style={{
              backgroundColor: '#ffffff',
              padding: '1rem 1.5rem',
              borderRadius: '16px',
              boxShadow: '0 10px 30px -5px rgba(234, 88, 12, 0.15)',
              display: 'flex',
              justifyContent: 'center',
              gap: '0.75rem',
              flexWrap: 'wrap',
              border: '1px solid #ffedd5',
            }}
          >
            {[
              { id: 'all', label: 'All Experiences' },
              { id: 'bar', label: '🍹 Open Bar & Dining' },
              { id: 'music', label: '🎶 Music Room & Lounge' },
              { id: 'adventure', label: '🚤 Yacht & Water Sports' },
              { id: 'spa', label: '🧘 Seaside Spa & Wellness' },
            ].map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  style={{
                    padding: '0.6rem 1.25rem',
                    borderRadius: '9999px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    backgroundColor: isActive ? '#ea580c' : '#ffffff',
                    color: isActive ? '#ffffff' : '#475569',
                    border: '1px solid',
                    borderColor: isActive ? '#ea580c' : '#e2e8f0',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Cards Grid */}
      <section style={{ padding: '4rem 0 2rem 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
              gap: '2rem',
            }}
          >
            {filteredExperiences.map((exp) => {
              const IconComp = exp.icon;
              return (
                <div
                  key={exp.id}
                  className="glass-card animate-fade-in"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    border: '1px solid #ffedd5',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 4px 20px -2px rgba(234, 88, 12, 0.08)',
                  }}
                >
                  <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                    <img
                      src={exp.image}
                      alt={exp.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        backgroundColor: '#ea580c',
                        color: '#ffffff',
                        padding: '0.3rem 0.85rem',
                        borderRadius: '9999px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {exp.badge}
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        bottom: '1rem',
                        right: '1rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(8px)',
                        color: '#ea580c',
                        padding: '0.4rem 0.85rem',
                        borderRadius: '10px',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                      }}
                    >
                      {exp.price}
                    </div>
                  </div>

                  <div style={{ padding: '1.75rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ea580c', marginBottom: '0.5rem' }}>
                      <IconComp size={20} />
                      <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{exp.subtitle}</span>
                    </div>

                    <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' }}>
                      {exp.title}
                    </h3>

                    <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.25rem', flexGrow: 1 }}>
                      {exp.description}
                    </p>

                    <div style={{ borderTop: '1px solid #ffedd5', paddingTop: '1rem', marginBottom: '1.25rem' }}>
                      {exp.highlights.slice(0, 3).map((h, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#475569', marginBottom: '0.4rem' }}>
                          <CheckCircle2 size={16} color="#ea580c" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => setSelectedExp(exp)}
                      className="btn-primary"
                      style={{
                        width: '100%',
                        justifyContent: 'center',
                        backgroundColor: '#ea580c',
                        borderRadius: '10px',
                        padding: '0.75rem',
                        fontSize: '0.95rem',
                      }}
                    >
                      <span>Reserve Experience</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reservation Modal */}
      {selectedExp && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            className="animate-fade-in"
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              maxWidth: '540px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
              position: 'relative',
            }}
          >
            {/* Modal Header */}
            <div style={{ position: 'relative', height: '160px' }}>
              <img src={selectedExp.image} alt={selectedExp.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(234, 88, 12, 0.4)' }} />
              <button
                onClick={() => setSelectedExp(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  backgroundColor: '#ffffff',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={20} color="#0f172a" />
              </button>
            </div>

            {/* Modal Form */}
            <div style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.25rem' }}>
                Reserve: {selectedExp.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#ea580c', fontWeight: 600, marginBottom: '1.25rem' }}>
                {selectedExp.timing} • {selectedExp.price}
              </p>

              {bookingSuccess ? (
                <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d', padding: '1.25rem', borderRadius: '12px', textAlign: 'center' }}>
                  <CheckCircle2 size={32} style={{ margin: '0 auto 0.5rem auto' }} />
                  <h4 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>Reservation Confirmed!</h4>
                  <p style={{ fontSize: '0.875rem' }}>Your resort experience has been reserved. Our concierge will contact you.</p>
                </div>
              ) : (
                <form onSubmit={handleBookExp}>
                  <div className="form-group">
                    <label>Guest Name</label>
                    <input type="text" className="form-control" placeholder="Alex Morgan" required />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label>Preferred Date</label>
                      <input type="date" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label>Guests</label>
                      <select className="form-control">
                        <option>1 Guest</option>
                        <option>2 Guests</option>
                        <option>3-4 Guests</option>
                        <option>5+ Private Group</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center', backgroundColor: '#ea580c', padding: '0.85rem', borderRadius: '10px', marginTop: '0.5rem' }}
                  >
                    Confirm Reservation
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Experiences;
