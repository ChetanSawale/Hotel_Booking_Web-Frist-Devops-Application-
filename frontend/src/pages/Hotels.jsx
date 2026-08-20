import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import HotelCard from '../components/HotelCard';
import SearchBar from '../components/SearchBar';
import { Filter, Star, MapPin, RefreshCw, Sparkles, Building2 } from 'lucide-react';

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

  const amenityOptions = ['Free High-Speed Wi-Fi', 'Infinity Pool', 'Spa & Wellness', 'Michelin Restaurant', 'Ski-in / Ski-out', 'Private Beach'];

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
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Explore Luxury Hotels</h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Browse premium hotel accommodations with live date availability and verified reviews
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
        <aside className="glass-panel" style={{ padding: '1.5rem', position: 'sticky', top: '90px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={18} color="var(--accent-primary)" /> Filters
            </h3>
            <button
              onClick={handleResetFilters}
              style={{ background: 'none', color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
            >
              <RefreshCw size={14} /> Reset
            </button>
          </div>

          {/* Room Type Filter */}
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label>Room Category</label>
            <select
              className="form-control"
              value={roomTypeFilter}
              onChange={(e) => setRoomTypeFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Single">Single Room</option>
              <option value="Double">Double Room</option>
              <option value="Deluxe">Deluxe Room</option>
              <option value="Suite">Suite</option>
              <option value="Family">Family Villa</option>
            </select>
          </div>

          {/* Min Rating Filter */}
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label>Minimum Star Rating</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[0, 3, 4, 4.5].map((star) => (
                <button
                  key={star}
                  onClick={() => setMinRatingFilter(star)}
                  style={{
                    flex: 1,
                    padding: '0.4rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    background: minRatingFilter === star ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.05)',
                    color: minRatingFilter === star ? '#fff' : 'var(--text-muted)',
                    border: '1px solid var(--border-subtle)',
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
              <label>Max Nightly Rate</label>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-primary)' }}>${maxPriceFilter}</span>
            </div>
            <input
              type="range"
              min="100"
              max="1000"
              step="50"
              value={maxPriceFilter}
              onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
            />
          </div>

          {/* Amenities Checkboxes */}
          <div className="form-group">
            <label style={{ marginBottom: '0.6rem' }}>Amenities</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {amenityOptions.map((amenity) => (
                <label key={amenity} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={selectedAmenities.includes(amenity)}
                    onChange={() => toggleAmenity(amenity)}
                    style={{ accentColor: 'var(--accent-primary)' }}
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
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              Searching luxury hotels...
            </div>
          ) : hotels.length === 0 ? (
            <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem' }}>
              <Building2 size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
              <h3>No Hotels Found</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Try adjusting your search criteria or resetting filters.
              </p>
              <button onClick={handleResetFilters} className="btn-secondary" style={{ marginTop: '1.5rem' }}>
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
  );
};

export default Hotels;
