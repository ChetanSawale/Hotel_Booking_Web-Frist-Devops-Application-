import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import HotelCard from '../components/HotelCard';
import SearchBar from '../components/SearchBar';
import { Filter, RefreshCw, Building2, Palmtree } from 'lucide-react';

const Hotels = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter state
  const [cityFilter, setCityFilter] = useState(searchParams.get('city') || '');
  const [roomTypeFilter, setRoomTypeFilter] = useState('');
  const [minRatingFilter, setMinRatingFilter] = useState(0);
  const [maxPriceFilter, setMaxPriceFilter] = useState(1000);
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const amenityOptions = [
    'Private Sandy Beach',
    'Beachfront Open Bar',
    'Vinyl Music Lounge',
    'Infinity Ocean Pool',
    'Overwater Spa',
    'Sunset Yacht Cruise',
  ];

  const fetchHotels = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (cityFilter) params.set('city', cityFilter);
      if (searchParams.get('checkIn')) params.set('checkIn', searchParams.get('checkIn'));
      if (searchParams.get('checkOut')) params.set('checkOut', searchParams.get('checkOut'));
      if (searchParams.get('guests')) params.set('guests', searchParams.get('guests'));

      if (roomTypeFilter) params.set('roomType', roomTypeFilter);
      if (minRatingFilter > 0) params.set('minRating', minRatingFilter.toString());
      if (maxPriceFilter < 1000) params.set('maxPrice', maxPriceFilter.toString());

      selectedAmenities.forEach((amenity) => params.append('amenity', amenity));

      const res = await api.get(`/hotels?${params.toString()}`);
      if (res.success && res.data) {
        setHotels(res.data);
      }
    } catch (error) {
      console.error('Error fetching hotels:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setCityFilter(searchParams.get('city') || '');
    fetchHotels();
  }, [searchParams, roomTypeFilter, minRatingFilter, maxPriceFilter, selectedAmenities]);

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const handleResetFilters = () => {
    setCityFilter('');
    setRoomTypeFilter('');
    setMinRatingFilter(0);
    setMaxPriceFilter(1000);
    setSelectedAmenities([]);
    setSearchParams({});
  };

  return (
    <div className="theme-hotels" style={{ backgroundColor: '#f0fdf4', minHeight: '100vh', padding: '3rem 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#0d9488',
              fontWeight: 700,
              fontSize: '0.85rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.5rem',
            }}
          >
            <Palmtree size={18} />
            <span>Curated Coastal Destinations</span>
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
            Beachfront Resorts & Luxury Villas
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
            Browse luxury overwater bungalows, oceanfront suites, and coastal sanctuaries with live availability.
          </p>
        </div>

        {/* Top Search Bar */}
        <div style={{ marginBottom: '2.5rem' }}>
          <SearchBar
            initialCity={searchParams.get('city') || ''}
            initialCheckIn={searchParams.get('checkIn') || ''}
            initialCheckOut={searchParams.get('checkOut') || ''}
            initialGuests={Number(searchParams.get('guests')) || 1}
          />
        </div>

        {/* Grid Layout: Filter Sidebar + Hotel Results */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(260px, 300px) 1fr',
          gap: '2rem',
          alignItems: 'start',
        }}>
          {/* Filter Sidebar */}
          <aside
            className="glass-panel"
            style={{
              padding: '1.5rem',
              position: 'sticky',
              top: '90px',
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #ccfbf1',
              boxShadow: '0 4px 20px -2px rgba(13, 148, 136, 0.08)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Filter size={18} color="#0d9488" /> Filters
              </h3>
              <button
                onClick={handleResetFilters}
                style={{ background: 'none', color: '#64748b', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.2rem', cursor: 'pointer' }}
              >
                <RefreshCw size={14} /> Reset
              </button>
            </div>

            {/* Room Type Filter */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label style={{ fontWeight: 600, color: '#0f172a' }}>Villa & Suite Category</label>
              <select
                className="form-control"
                value={roomTypeFilter}
                onChange={(e) => setRoomTypeFilter(e.target.value)}
                style={{ borderColor: '#cbd5e1', backgroundColor: '#ffffff' }}
              >
                <option value="">All Categories</option>
                <option value="Single">Single Ocean Room</option>
                <option value="Double">Double Beach Suite</option>
                <option value="Deluxe">Deluxe Overwater Bungalow</option>
                <option value="Suite">Penthouse Suite</option>
                <option value="Family">Family Beach Villa</option>
              </select>
            </div>

            {/* Min Rating Filter */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label style={{ fontWeight: 600, color: '#0f172a' }}>Minimum Rating</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {[0, 3, 4, 4.5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setMinRatingFilter(star)}
                    style={{
                      flex: 1,
                      padding: '0.4rem',
                      borderRadius: '8px',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      backgroundColor: minRatingFilter === star ? '#0d9488' : '#ffffff',
                      color: minRatingFilter === star ? '#ffffff' : '#475569',
                      border: '1px solid',
                      borderColor: minRatingFilter === star ? '#0d9488' : '#cbd5e1',
                      cursor: 'pointer',
                    }}
                  >
                    {star === 0 ? 'Any' : `${star}+ ★`}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Price Range Slider */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                <label style={{ fontWeight: 600, color: '#0f172a' }}>Max Nightly Rate</label>
                <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0d9488' }}>${maxPriceFilter}</span>
              </div>
              <input
                type="range"
                min="100"
                max="1000"
                step="50"
                value={maxPriceFilter}
                onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#0d9488' }}
              />
            </div>

            {/* Amenities Checkboxes */}
            <div className="form-group">
              <label style={{ marginBottom: '0.6rem', fontWeight: 600, color: '#0f172a' }}>Resort Amenities</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {amenityOptions.map((amenity) => (
                  <label key={amenity} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#475569', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={selectedAmenities.includes(amenity)}
                      onChange={() => toggleAmenity(amenity)}
                      style={{ accentColor: '#0d9488' }}
                    />
                    {amenity}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Hotel Cards Grid */}
          <main>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b', fontSize: '1.1rem' }}>
                Searching beachfront resorts...
              </div>
            ) : hotels.length === 0 ? (
              <div
                className="glass-panel"
                style={{
                  textAlign: 'center',
                  padding: '4rem',
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  border: '1px solid #ccfbf1',
                }}
              >
                <Building2 size={48} color="#94a3b8" style={{ marginBottom: '1rem' }} />
                <h3 style={{ color: '#0f172a' }}>No Resorts Found</h3>
                <p style={{ color: '#64748b', marginTop: '0.5rem' }}>
                  Try adjusting your destination city or resetting filters.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="btn-secondary"
                  style={{ marginTop: '1.5rem', borderRadius: '10px' }}
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}>
                {hotels.map((hotel) => (
                  <HotelCard key={hotel._id} hotel={hotel} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Hotels;
