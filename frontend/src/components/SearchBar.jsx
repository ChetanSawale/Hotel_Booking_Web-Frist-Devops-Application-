import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, SlidersHorizontal } from 'lucide-react';

const SearchBar = ({ initialCity = '', initialCheckIn = '', initialCheckOut = '', initialGuests = 1, onSearch = null }) => {
  const navigate = useNavigate();
  const [city, setCity] = useState(initialCity);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests.toString());

    if (onSearch) {
      onSearch({ city, checkIn, checkOut, guests });
    } else {
      navigate(`/hotels?${params.toString()}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel animate-fade-in"
      style={{
        padding: '1.25rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '1rem',
        alignItems: 'end',
        background: 'rgba(17, 24, 39, 0.85)',
        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
      }}
    >
      {/* Destination / City */}
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#a5b4fc', fontWeight: 600 }}>
          <MapPin size={16} /> Destination City
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="e.g. Paris, Malibu, Zermatt"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      {/* Check-In Date */}
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#a5b4fc', fontWeight: 600 }}>
          <Calendar size={16} /> Check-In
        </label>
        <input
          type="date"
          className="form-control"
          value={checkIn}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => setCheckIn(e.target.value)}
        />
      </div>

      {/* Check-Out Date */}
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#a5b4fc', fontWeight: 600 }}>
          <Calendar size={16} /> Check-Out
        </label>
        <input
          type="date"
          className="form-control"
          value={checkOut}
          min={checkIn || new Date().toISOString().split('T')[0]}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </div>

      {/* Guests */}
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#a5b4fc', fontWeight: 600 }}>
          <Users size={16} /> Guests
        </label>
        <select
          className="form-control"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
        >
          <option value={1}>1 Guest</option>
          <option value={2}>2 Guests</option>
          <option value={3}>3 Guests</option>
          <option value={4}>4 Guests</option>
          <option value={5}>5+ Guests</option>
        </select>
      </div>

      {/* Search Button */}
      <div>
        <button
          type="submit"
          className="btn-primary"
          style={{
            width: '100%',
            height: '46px',
            justifyContent: 'center',
            fontSize: '1rem',
          }}
        >
          <Search size={18} /> Search Hotels
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
