import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import HotelCard from '../components/HotelCard';
import HeroSlider from '../components/HeroSlider';
import HotelGallery from '../components/HotelGallery';
import api from '../services/api';
import { Palmtree, GlassWater, Music, Waves, Shield, Star, ArrowRight, Compass } from 'lucide-react';

const Home = () => {
  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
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
    <div className="theme-home" style={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      {/* Interactive Hero Slider Banner */}
      <HeroSlider />

      {/* Floating Beachfront Search Bar */}
      <div className="container" style={{ marginTop: '-3rem', position: 'relative', zIndex: 10 }}>
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          padding: '1.5rem',
          boxShadow: '0 12px 35px -5px rgba(2, 132, 199, 0.15)',
          border: '1px solid #e0f2fe',
        }}>
          <SearchBar />
        </div>
      </div>

      {/* Featured Beach Resorts Grid Section */}
      <section style={{ padding: '5rem 0 3rem 0' }}>
        <div className="container">
          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '2.5rem',
            flexWrap: 'wrap',
            gap: '1rem',
          }}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: '#0284c7',
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.5rem',
              }}>
                <Palmtree size={18} />
                <span>Oceanfront Sanctuaries</span>
              </div>
              <h2 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a' }}>
                Featured Beach Resorts & Villas
              </h2>
            </div>

            <Link
              to="/hotels"
              className="btn-secondary"
              style={{
                borderRadius: '10px',
                borderColor: '#cbd5e1',
                padding: '0.7rem 1.4rem',
                fontSize: '0.95rem',
                fontWeight: 600,
              }}
            >
              <span>View All Beach Resorts</span>
              <ArrowRight size={18} color="#0284c7" />
            </Link>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b', fontSize: '1.1rem' }}>
              Loading beachfront resorts...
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
        </div>
      </section>

      {/* Beach Lifestyle Quick Features Banner */}
      <section style={{ padding: '3.5rem 0', backgroundColor: '#e0f2fe', borderTop: '1px solid #bae6fd', borderBottom: '1px solid #bae6fd' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.75rem',
            textAlign: 'center',
          }}>
            <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: '16px', border: '1px solid #bae6fd' }}>
              <GlassWater size={36} color="#ea580c" style={{ margin: '0 auto 0.75rem auto' }} />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.35rem' }}>Beachfront Open Bar</h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Unlimited signature tropical cocktails & ocean lounges.</p>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: '16px', border: '1px solid #bae6fd' }}>
              <Music size={36} color="#0284c7" style={{ margin: '0 auto 0.75rem auto' }} />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.35rem' }}>Vinyl & Music Lounge</h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Hi-Fi vinyl sound system & nightly acoustic beach sets.</p>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: '16px', border: '1px solid #bae6fd' }}>
              <Waves size={36} color="#0d9488" style={{ margin: '0 auto 0.75rem auto' }} />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.35rem' }}>Private Ocean Access</h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Direct soft sand access, overwater cabanas & jet skis.</p>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: '16px', border: '1px solid #bae6fd' }}>
              <Shield size={36} color="#16a34a" style={{ margin: '0 auto 0.75rem auto' }} />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.35rem' }}>24/7 Butler Service</h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Dedicated VIP concierge & personalized dining setup.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Inside the Hotel Photo Gallery Component */}
      <HotelGallery />
    </div>
  );
};

export default Home;
