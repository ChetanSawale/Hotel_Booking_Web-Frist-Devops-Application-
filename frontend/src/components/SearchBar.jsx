import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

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
        backgroundColor: '#ffffff',
        boxShadow: '0 12px 35px -5px rgba(2, 132, 199, 0.12)',
        border: '1px solid #e0f2fe',
        borderRadius: '16px',
      }}
    >
      {/* Destination / City */}
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0284c7', fontWeight: 700 }}>
          <MapPin size={16} /> Destination / Beach
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="e.g. Malibu, Bora Bora, Positano"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', color: '#0f172a' }}
        />
      </div>

      {/* Check-In Date */}
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0284c7', fontWeight: 700 }}>
          <Calendar size={16} /> Check-In Date
        </label>
        <input
          type="date"
          className="form-control"
          value={checkIn}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => setCheckIn(e.target.value)}
          style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', color: '#0f172a' }}
        />
      </div>

      {/* Check-Out Date */}
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0284c7', fontWeight: 700 }}>
          <Calendar size={16} /> Check-Out Date
        </label>
        <input
          type="date"
          className="form-control"
          value={checkOut}
          min={checkIn || new Date().toISOString().split('T')[0]}
          onChange={(e) => setCheckOut(e.target.value)}
          style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', color: '#0f172a' }}
        />
      </div>

      {/* Guests */}
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0284c7', fontWeight: 700 }}>
          <Users size={16} /> Guests
        </label>
        <select
          className="form-control"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', color: '#0f172a' }}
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
            backgroundColor: '#0284c7',
            borderRadius: '10px',
            boxShadow: '0 4px 14px rgba(2, 132, 199, 0.3)',
          }}
        >
          <Search size={18} /> Search Resorts
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
