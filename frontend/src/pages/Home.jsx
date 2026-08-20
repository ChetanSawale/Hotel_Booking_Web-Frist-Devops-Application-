import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import HotelCard from '../components/HotelCard';
import api from '../services/api';
import { Sparkles, Shield, Award, MapPin, ArrowRight, Star } from 'lucide-react';

const Home = () => {
  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await api.get('/hotels');
        if (res.success && res.data) {
          setFeaturedHotels(res.data.slice(0, 3));
        }
      } catch (err) {
        console.error('Failed to fetch featured hotels:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 0 6rem 0',
        background: 'radial-gradient(circle at 50% 20%, rgba(99, 102, 241, 0.25) 0%, rgba(11, 15, 25, 0.95) 70%)',
      }}>
        {/* Background Image Layer */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
          zIndex: 0,
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, textCenter: 'center' }}>
          <div style={{ maxWidth: '850px', margin: '0 auto 3rem auto', textAlign: 'center' }}>
            <span className="badge badge-gold" style={{ marginBottom: '1.25rem', padding: '0.4rem 1rem', fontSize: '0.85rem' }}>
              <Sparkles size={14} /> World-Class Luxury Hotel Reservations
            </span>

            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #ffffff 30%, #c7d2fe 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Discover Extraordinary Destinations & Sanctuary Suites
            </h1>

            <p style={{
              fontSize: '1.15rem',
              color: 'var(--text-muted)',
              marginBottom: '2rem',
              lineHeight: '1.6',
            }}>
              Experience instant booking confirmation, guaranteed real-time availability, and five-star hospitality across handpicked resorts worldwide.
            </p>
          </div>

          {/* Interactive Search Container */}
          <div style={{ maxWidth: '1050px', margin: '0 auto' }}>
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Featured Hotels Grid Section */}
      <section className="container" style={{ marginTop: '-2rem', position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '2rem',
        }}>
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>Featured Luxury Retreats</h2>
            <p style={{ color: 'var(--text-muted)' }}>Top rated sanctuaries handpicked for extraordinary comfort</p>
          </div>

          <Link to="/hotels" className="btn-secondary" style={{ padding: '0.6rem 1.25rem' }}>
            Explore All Hotels <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
            Loading luxury hotels...
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
          }}>
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel._id} hotel={hotel} />
            ))}
          </div>
        )}
      </section>

      {/* Value Proposition Highlights */}
      <section style={{ margin: '6rem 0', background: 'rgba(17, 24, 39, 0.5)', padding: '5rem 0', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3.5rem auto' }}>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '0.8rem' }}>The LuxeHaven Standard</h2>
            <p style={{ color: 'var(--text-muted)' }}>Engineered to deliver seamless booking with absolute peace of mind</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem',
          }}>
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                <Shield size={28} color="var(--accent-primary)" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Zero Double-Booking</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Our automated date-overlap algorithm validates room availability in real-time before confirming any reservation.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                <Award size={28} color="var(--gold-accent)" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Verified Luxury Only</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Every property undergoes rigorous multi-point verification for amenities, design standards, and service quality.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                <Star size={28} color="#10b981" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Authentic Guest Reviews</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Reviews are strictly restricted to verified guests who have completed their stays at the property.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
