import React, { useEffect, useState } from 'react';
import api from '../services/api';
import {
  Building2,
  BedDouble,
  Users,
  CalendarCheck,
  Plus,
  Trash2,
  Edit,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('stats'); // 'stats' | 'hotels' | 'rooms' | 'bookings' | 'users'

  // Data states
  const [stats, setStats] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Hotel Modal Form State
  const [showHotelModal, setShowHotelModal] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);
  const [hotelForm, setHotelForm] = useState({
    name: '',
    description: '',
    city: '',
    state: '',
    country: '',
    address: '',
    images: '',
    amenities: '',
  });

  // Room Modal Form State
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [roomForm, setRoomForm] = useState({
    hotelId: '',
    roomNumber: '',
    roomType: 'Deluxe',
    pricePerNight: 150,
    capacity: 2,
    description: '',
    amenities: '',
  });

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const statsRes = await api.get('/admin/stats');
      if (statsRes.success) setStats(statsRes.data);

      const hotelsRes = await api.get('/hotels');
      if (hotelsRes.success) setHotels(hotelsRes.data);

      const bookingsRes = await api.get('/admin/bookings');
      if (bookingsRes.success) setBookings(bookingsRes.data);

      const usersRes = await api.get('/admin/users');
      if (usersRes.success) setUsers(usersRes.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch admin dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    loadAdminData();
  }, []);

  // Hotel Actions
  const handleOpenHotelModal = (hotel = null) => {
    if (hotel) {
      setEditingHotel(hotel);
      setHotelForm({
        name: hotel.name,
        description: hotel.description,
        city: hotel.location?.city || '',
        state: hotel.location?.state || '',
        country: hotel.location?.country || '',
        address: hotel.location?.address || '',
        images: hotel.images ? hotel.images.join(', ') : '',
        amenities: hotel.amenities ? hotel.amenities.join(', ') : '',
      });
    } else {
      setEditingHotel(null);
      setHotelForm({
        name: '',
        description: '',
        city: '',
        state: '',
        country: '',
        address: '',
        images: '',
        amenities: '',
      });
    }
    setShowHotelModal(true);
  };

  const handleSaveHotel = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: hotelForm.name,
        description: hotelForm.description,
        location: {
          city: hotelForm.city,
          state: hotelForm.state,
          country: hotelForm.country,
          address: hotelForm.address,
        },
        images: hotelForm.images ? hotelForm.images.split(',').map((s) => s.trim()) : [],
        amenities: hotelForm.amenities ? hotelForm.amenities.split(',').map((s) => s.trim()) : [],
      };

      if (editingHotel) {
        await api.put(`/hotels/${editingHotel._id}`, payload);
      } else {
        await api.post('/hotels', payload);
      }

      setShowHotelModal(false);
      loadAdminData();
    } catch (err) {
      alert(err.message || 'Hotel save failed');
    }
  };

  const handleDeleteHotel = async (id) => {
    if (!window.confirm('Delete this hotel and all its associated rooms?')) return;
    try {
      await api.delete(`/hotels/${id}`);
      loadAdminData();
    } catch (err) {
      alert(err.message || 'Hotel deletion failed');
    }
  };

  // Room Actions
  const handleOpenRoomModal = (room = null) => {
    if (room) {
      setEditingRoom(room);
      setRoomForm({
        hotelId: room.hotelId,
        roomNumber: room.roomNumber,
        roomType: room.roomType,
        pricePerNight: room.pricePerNight,
        capacity: room.capacity,
        description: room.description || '',
        amenities: room.amenities ? room.amenities.join(', ') : '',
      });
    } else {
      setEditingRoom(null);
      setRoomForm({
        hotelId: hotels.length > 0 ? hotels[0]._id : '',
        roomNumber: '',
        roomType: 'Deluxe',
        pricePerNight: 150,
        capacity: 2,
        description: '',
        amenities: '',
      });
    }
    setShowRoomModal(true);
  };

  const handleSaveRoom = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        hotelId: roomForm.hotelId,
        roomNumber: roomForm.roomNumber,
        roomType: roomForm.roomType,
        pricePerNight: Number(roomForm.pricePerNight),
        capacity: Number(roomForm.capacity),
        description: roomForm.description,
        amenities: roomForm.amenities ? roomForm.amenities.split(',').map((s) => s.trim()) : [],
      };

      if (editingRoom) {
        await api.put(`/rooms/${editingRoom._id}`, payload);
      } else {
        await api.post('/rooms', payload);
      }

      setShowRoomModal(false);
      loadAdminData();
    } catch (err) {
      alert(err.message || 'Room save failed');
    }
  };

  const handleDeleteRoom = async (roomId) => {
    if (!window.confirm('Delete this room?')) return;
    try {
      await api.delete(`/rooms/${roomId}`);
      loadAdminData();
    } catch (err) {
      alert(err.message || 'Room deletion failed');
    }
  };

  // Booking Status Modification
  const handleUpdateBookingStatus = async (bookingId, status) => {
    try {
      await api.patch(`/admin/bookings/${bookingId}/status`, { status });
      loadAdminData();
    } catch (err) {
      alert(err.message || 'Status update failed');
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center', color: '#64748b', fontSize: '1.1rem' }}>
        Loading Admin Operations...
      </div>
    );
  }

  return (
    <div className="theme-admin" style={{ backgroundColor: '#f1f5f9', minHeight: '100vh', padding: '3rem 0' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <ShieldCheck size={28} color="#b45309" /> Executive Admin Suite
            </h1>
            <p style={{ color: '#64748b', fontSize: '1.05rem' }}>Manage beachfront properties, villa listings, and guest analytics</p>
          </div>

          <button onClick={loadAdminData} className="btn-secondary" style={{ padding: '0.6rem 1.2rem', borderRadius: '10px' }}>
            <RefreshCw size={16} /> Refresh Analytics
          </button>
        </div>

        {error && <div className="alert-error">{error}</div>}

        {/* High Level Metric Widgets */}
        {stats && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.5rem',
          }}>
            <div className="glass-panel" style={{ padding: '1.25rem', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block', fontWeight: 600 }}>Total Resorts</span>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a' }}>{stats.totalHotels}</div>
            </div>

            <div className="glass-panel" style={{ padding: '1.25rem', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block', fontWeight: 600 }}>Villas & Rooms</span>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a' }}>{stats.totalRooms}</div>
            </div>

            <div className="glass-panel" style={{ padding: '1.25rem', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block', fontWeight: 600 }}>Registered Guests</span>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a' }}>{stats.totalUsers}</div>
            </div>

            <div className="glass-panel" style={{ padding: '1.25rem', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block', fontWeight: 600 }}>Total Bookings</span>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0284c7' }}>{stats.totalBookings}</div>
            </div>

            <div className="glass-panel" style={{ padding: '1.25rem', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block', fontWeight: 600 }}>Gross Revenue</span>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#b45309' }}>${stats.totalRevenue}</div>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', borderBottom: '1px solid #cbd5e1', paddingBottom: '1rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('stats')}
            className={activeTab === 'stats' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '0.55rem 1.25rem', fontSize: '0.9rem', backgroundColor: activeTab === 'stats' ? '#334155' : '#ffffff', borderRadius: '8px' }}
          >
            <Building2 size={16} /> Resorts ({hotels.length})
          </button>

          <button
            onClick={() => setActiveTab('rooms')}
            className={activeTab === 'rooms' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '0.55rem 1.25rem', fontSize: '0.9rem', backgroundColor: activeTab === 'rooms' ? '#334155' : '#ffffff', borderRadius: '8px' }}
          >
            <BedDouble size={16} /> Villas & Rooms
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={activeTab === 'bookings' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '0.55rem 1.25rem', fontSize: '0.9rem', backgroundColor: activeTab === 'bookings' ? '#334155' : '#ffffff', borderRadius: '8px' }}
          >
            <CalendarCheck size={16} /> Bookings ({bookings.length})
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '0.55rem 1.25rem', fontSize: '0.9rem', backgroundColor: activeTab === 'users' ? '#334155' : '#ffffff', borderRadius: '8px' }}
          >
            <Users size={16} /> Guest Accounts ({users.length})
          </button>
        </div>

        {/* TAB 1: HOTELS MANAGEMENT */}
        {activeTab === 'stats' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>Registered Resorts</h2>
              <button onClick={() => handleOpenHotelModal()} className="btn-primary" style={{ backgroundColor: '#334155', borderRadius: '8px' }}>
                <Plus size={16} /> Add New Resort
              </button>
            </div>

            <div className="glass-panel" style={{ overflowX: 'auto', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                    <th style={{ padding: '1rem' }}>Resort Name</th>
                    <th style={{ padding: '1rem' }}>Location</th>
                    <th style={{ padding: '1rem' }}>Rating</th>
                    <th style={{ padding: '1rem' }}>Rooms Count</th>
                    <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {hotels.map((h) => (
                    <tr key={h._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '1rem', fontWeight: 700, color: '#0f172a' }}>{h.name}</td>
                      <td style={{ padding: '1rem', color: '#64748b' }}>{h.location?.city}, {h.location?.country}</td>
                      <td style={{ padding: '1rem', color: '#b45309', fontWeight: 700 }}>{h.rating} ★</td>
                      <td style={{ padding: '1rem', color: '#0f172a', fontWeight: 600 }}>{h.rooms?.length || 0}</td>
                      <td style={{ padding: '1rem', textAlign: 'right' }}>
                        <button onClick={() => handleOpenHotelModal(h)} className="btn-secondary" style={{ padding: '0.4rem', marginRight: '0.5rem', borderRadius: '6px' }}>
                          <Edit size={14} />
                        </button>
                        <button onClick={() => handleDeleteHotel(h._id)} className="btn-danger" style={{ padding: '0.4rem', borderRadius: '6px' }}>
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ROOMS CATALOG */}
        {activeTab === 'rooms' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>All Rooms & Overwater Suites</h2>
              <button onClick={() => handleOpenRoomModal()} className="btn-primary" style={{ backgroundColor: '#334155', borderRadius: '8px' }}>
                <Plus size={16} /> Add Room / Suite
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {hotels.flatMap((h) => (h.rooms || []).map((r) => ({ ...r, hotelName: h.name }))).map((room) => (
                <div key={room._id} className="glass-panel" style={{ padding: '1.25rem', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{room.roomNumber} ({room.roomType})</h4>
                    <strong style={{ color: '#b45309', fontSize: '1.1rem' }}>${room.pricePerNight}/night</strong>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.8rem' }}>
                    Resort: {room.hotelName} • Capacity: {room.capacity} Guests
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                    <button onClick={() => handleOpenRoomModal(room)} className="btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', borderRadius: '6px' }}>
                      <Edit size={14} /> Edit
                    </button>
                    <button onClick={() => handleDeleteRoom(room._id)} className="btn-danger" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', borderRadius: '6px' }}>
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SYSTEM BOOKINGS */}
        {activeTab === 'bookings' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>All System Bookings</h2>

            <div className="glass-panel" style={{ overflowX: 'auto', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                    <th style={{ padding: '1rem' }}>Guest User</th>
                    <th style={{ padding: '1rem' }}>Resort & Suite</th>
                    <th style={{ padding: '1rem' }}>Dates</th>
                    <th style={{ padding: '1rem' }}>Total</th>
                    <th style={{ padding: '1rem' }}>Status</th>
                    <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '1rem' }}>
                        <strong style={{ display: 'block', color: '#0f172a' }}>{b.userId?.name || 'Guest'}</strong>
                        <span style={{ color: '#64748b', fontSize: '0.75rem' }}>{b.userId?.email}</span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <strong style={{ display: 'block', color: '#0f172a' }}>{b.hotelId?.name}</strong>
                        <span style={{ color: '#64748b', fontSize: '0.75rem' }}>{b.roomId?.roomNumber} ({b.roomId?.roomType})</span>
                      </td>
                      <td style={{ padding: '1rem', color: '#64748b' }}>
                        {new Date(b.checkInDate).toLocaleDateString()} - {new Date(b.checkOutDate).toLocaleDateString()}
                      </td>
                      <td style={{ padding: '1rem', color: '#b45309', fontWeight: 800 }}>${b.totalPrice}</td>
                      <td style={{ padding: '1rem' }}>
                        <span className={`badge ${b.status === 'confirmed' ? 'badge-indigo' : b.status === 'completed' ? 'badge-success' : 'badge-danger'}`}>
                          {b.status}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'right' }}>
                        {b.status === 'confirmed' && (
                          <div style={{ display: 'flex', gap: '0.3rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => handleUpdateBookingStatus(b._id, 'completed')} className="btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', color: '#16a34a', borderColor: '#bbf7d0', borderRadius: '6px' }}>
                              Mark Completed
                            </button>
                            <button onClick={() => handleUpdateBookingStatus(b._id, 'cancelled')} className="btn-danger" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', borderRadius: '6px' }}>
                              Cancel
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: USERS LIST */}
        {activeTab === 'users' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>Registered Platform Users</h2>

            <div className="glass-panel" style={{ overflowX: 'auto', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                    <th style={{ padding: '1rem' }}>Name</th>
                    <th style={{ padding: '1rem' }}>Email</th>
                    <th style={{ padding: '1rem' }}>Phone</th>
                    <th style={{ padding: '1rem' }}>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '1rem', fontWeight: 700, color: '#0f172a' }}>{u.name}</td>
                      <td style={{ padding: '1rem', color: '#64748b' }}>{u.email}</td>
                      <td style={{ padding: '1rem', color: '#64748b' }}>{u.phone || 'N/A'}</td>
                      <td style={{ padding: '1rem' }}>
                        <span className={`badge ${u.role === 'admin' ? 'badge-gold' : 'badge-indigo'}`}>
                          {u.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Hotel Create / Edit Modal */}
        {showHotelModal && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(8px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '600px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto', backgroundColor: '#ffffff', borderRadius: '20px' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>{editingHotel ? 'Edit Resort' : 'Add New Resort'}</h3>

              <form onSubmit={handleSaveHotel} style={{ marginTop: '1.5rem' }}>
                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Resort Name</label>
                  <input type="text" className="form-control" required value={hotelForm.name} onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                </div>

                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Description</label>
                  <textarea rows="3" className="form-control" required value={hotelForm.description} onChange={(e) => setHotelForm({ ...hotelForm, description: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label style={{ fontWeight: 600, color: '#0f172a' }}>City</label>
                    <input type="text" className="form-control" required value={hotelForm.city} onChange={(e) => setHotelForm({ ...hotelForm, city: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                  </div>
                  <div className="form-group">
                    <label style={{ fontWeight: 600, color: '#0f172a' }}>Country</label>
                    <input type="text" className="form-control" required value={hotelForm.country} onChange={(e) => setHotelForm({ ...hotelForm, country: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                  </div>
                </div>

                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Address</label>
                  <input type="text" className="form-control" required value={hotelForm.address} onChange={(e) => setHotelForm({ ...hotelForm, address: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                </div>

                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Image URLs (comma separated)</label>
                  <input type="text" className="form-control" placeholder="https://..., https://..." value={hotelForm.images} onChange={(e) => setHotelForm({ ...hotelForm, images: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                </div>

                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Amenities (comma separated)</label>
                  <input type="text" className="form-control" placeholder="Beachfront Open Bar, Vinyl Lounge, Overwater Spa" value={hotelForm.amenities} onChange={(e) => setHotelForm({ ...hotelForm, amenities: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                  <button type="button" onClick={() => setShowHotelModal(false)} className="btn-secondary" style={{ borderRadius: '8px' }}>Cancel</button>
                  <button type="submit" className="btn-primary" style={{ backgroundColor: '#334155', borderRadius: '8px' }}>Save Resort</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Room Create / Edit Modal */}
        {showRoomModal && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(8px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '2rem', backgroundColor: '#ffffff', borderRadius: '20px' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>{editingRoom ? 'Edit Room / Suite' : 'Add New Room / Suite'}</h3>

              <form onSubmit={handleSaveRoom} style={{ marginTop: '1.5rem' }}>
                {!editingRoom && (
                  <div className="form-group">
                    <label style={{ fontWeight: 600, color: '#0f172a' }}>Belongs to Resort</label>
                    <select className="form-control" value={roomForm.hotelId} onChange={(e) => setRoomForm({ ...roomForm, hotelId: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}>
                      {hotels.map((h) => (
                        <option key={h._id} value={h._id}>{h.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Room / Suite Title</label>
                  <input type="text" className="form-control" required placeholder="Villa 101" value={roomForm.roomNumber} onChange={(e) => setRoomForm({ ...roomForm, roomNumber: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label style={{ fontWeight: 600, color: '#0f172a' }}>Category</label>
                    <select className="form-control" value={roomForm.roomType} onChange={(e) => setRoomForm({ ...roomForm, roomType: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}>
                      <option value="Single">Single</option>
                      <option value="Double">Double</option>
                      <option value="Deluxe">Deluxe</option>
                      <option value="Suite">Suite</option>
                      <option value="Family">Family</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label style={{ fontWeight: 600, color: '#0f172a' }}>Nightly Price ($)</label>
                    <input type="number" className="form-control" required value={roomForm.pricePerNight} onChange={(e) => setRoomForm({ ...roomForm, pricePerNight: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                  </div>
                </div>

                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Guest Capacity</label>
                  <input type="number" className="form-control" required min="1" value={roomForm.capacity} onChange={(e) => setRoomForm({ ...roomForm, capacity: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                </div>

                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Description</label>
                  <input type="text" className="form-control" value={roomForm.description} onChange={(e) => setRoomForm({ ...roomForm, description: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                </div>

                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#0f172a' }}>Amenities (comma separated)</label>
                  <input type="text" className="form-control" placeholder="Ocean View, Plunge Pool, Balcony" value={roomForm.amenities} onChange={(e) => setRoomForm({ ...roomForm, amenities: e.target.value })} style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }} />
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                  <button type="button" onClick={() => setShowRoomModal(false)} className="btn-secondary" style={{ borderRadius: '8px' }}>Cancel</button>
                  <button type="submit" className="btn-primary" style={{ backgroundColor: '#334155', borderRadius: '8px' }}>Save Room</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
