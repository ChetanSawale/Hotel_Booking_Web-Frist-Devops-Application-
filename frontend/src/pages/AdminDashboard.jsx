import React, { useEffect, useState } from 'react';
import api from '../services/api';
import {
  Building2,
  BedDouble,
  Users,
  CalendarCheck,
  DollarSign,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  XCircle,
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
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
        Loading Admin Analytics & Operations...
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShieldCheck size={28} color="#fbbf24" /> Executive Admin Suite
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage properties, rooms, system bookings, and platform metrics</p>
        </div>

        <button onClick={loadAdminData} className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>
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
          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Total Hotels</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)' }}>{stats.totalHotels}</div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Total Rooms</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)' }}>{stats.totalRooms}</div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Registered Users</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)' }}>{stats.totalUsers}</div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Total Bookings</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#a5b4fc' }}>{stats.totalBookings}</div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Platform Revenue</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fbbf24' }}>${stats.totalRevenue}</div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('stats')}
          className={activeTab === 'stats' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
        >
          <Building2 size={16} /> Hotels Management ({hotels.length})
        </button>

        <button
          onClick={() => setActiveTab('rooms')}
          className={activeTab === 'rooms' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
        >
          <BedDouble size={16} /> Rooms Catalog
        </button>

        <button
          onClick={() => setActiveTab('bookings')}
          className={activeTab === 'bookings' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
        >
          <CalendarCheck size={16} /> System Bookings ({bookings.length})
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
        >
          <Users size={16} /> User Accounts ({users.length})
        </button>
      </div>

      {/* TAB 1: HOTELS MANAGEMENT */}
      {activeTab === 'stats' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2>Registered Hotels</h2>
            <button onClick={() => handleOpenHotelModal()} className="btn-primary">
              <Plus size={16} /> Add New Hotel
            </button>
          </div>

          <div className="glass-panel" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Hotel Name</th>
                  <th style={{ padding: '1rem' }}>Location</th>
                  <th style={{ padding: '1rem' }}>Rating</th>
                  <th style={{ padding: '1rem' }}>Rooms Count</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {hotels.map((h) => (
                  <tr key={h._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '1rem', fontWeight: 600 }}>{h.name}</td>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{h.location?.city}, {h.location?.country}</td>
                    <td style={{ padding: '1rem', color: '#f59e0b', fontWeight: 700 }}>{h.rating} ★</td>
                    <td style={{ padding: '1rem' }}>{h.rooms?.length || 0}</td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <button onClick={() => handleOpenHotelModal(h)} className="btn-secondary" style={{ padding: '0.4rem', marginRight: '0.5rem' }}>
                        <Edit size={14} />
                      </button>
                      <button onClick={() => handleDeleteHotel(h._id)} className="btn-danger" style={{ padding: '0.4rem' }}>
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
            <h2>All Hotel Rooms</h2>
            <button onClick={() => handleOpenRoomModal()} className="btn-primary">
              <Plus size={16} /> Add Room
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {hotels.flatMap((h) => (h.rooms || []).map((r) => ({ ...r, hotelName: h.name }))).map((room) => (
              <div key={room._id} className="glass-panel" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h4 style={{ fontSize: '1.1rem' }}>{room.roomNumber} ({room.roomType})</h4>
                  <strong style={{ color: '#fbbf24' }}>${room.pricePerNight}/night</strong>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
                  Hotel: {room.hotelName} • Capacity: {room.capacity} Guests
                </p>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                  <button onClick={() => handleOpenRoomModal(room)} className="btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
                    <Edit size={14} /> Edit
                  </button>
                  <button onClick={() => handleDeleteRoom(room._id)} className="btn-danger" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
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
          <h2 style={{ marginBottom: '1.5rem' }}>All Platform Bookings</h2>

          <div className="glass-panel" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Guest User</th>
                  <th style={{ padding: '1rem' }}>Hotel & Room</th>
                  <th style={{ padding: '1rem' }}>Dates</th>
                  <th style={{ padding: '1rem' }}>Total</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '1rem' }}>
                      <strong style={{ display: 'block' }}>{b.userId?.name || 'Guest'}</strong>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{b.userId?.email}</span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <strong style={{ display: 'block' }}>{b.hotelId?.name}</strong>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{b.roomId?.roomNumber} ({b.roomId?.roomType})</span>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>
                      {new Date(b.checkInDate).toLocaleDateString()} - {new Date(b.checkOutDate).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '1rem', color: '#fbbf24', fontWeight: 700 }}>${b.totalPrice}</td>
                    <td style={{ padding: '1rem' }}>
                      <span className={`badge ${b.status === 'confirmed' ? 'badge-indigo' : b.status === 'completed' ? 'badge-success' : 'badge-danger'}`}>
                        {b.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      {b.status === 'confirmed' && (
                        <div style={{ display: 'flex', gap: '0.3rem', justifyContent: 'flex-end' }}>
                          <button onClick={() => handleUpdateBookingStatus(b._id, 'completed')} className="btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', color: '#6ee7b7' }}>
                            Mark Completed
                          </button>
                          <button onClick={() => handleUpdateBookingStatus(b._id, 'cancelled')} className="btn-danger" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}>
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
          <h2 style={{ marginBottom: '1.5rem' }}>Registered Platform Users</h2>

          <div className="glass-panel" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Name</th>
                  <th style={{ padding: '1rem' }}>Email</th>
                  <th style={{ padding: '1rem' }}>Phone</th>
                  <th style={{ padding: '1rem' }}>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '1rem', fontWeight: 600 }}>{u.name}</td>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{u.email}</td>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{u.phone || 'N/A'}</td>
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
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '600px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}>
            <h3>{editingHotel ? 'Edit Hotel' : 'Add New Hotel'}</h3>

            <form onSubmit={handleSaveHotel} style={{ marginTop: '1.5rem' }}>
              <div className="form-group">
                <label>Hotel Name</label>
                <input type="text" className="form-control" required value={hotelForm.name} onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })} />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea rows="3" className="form-control" required value={hotelForm.description} onChange={(e) => setHotelForm({ ...hotelForm, description: e.target.value })} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>City</label>
                  <input type="text" className="form-control" required value={hotelForm.city} onChange={(e) => setHotelForm({ ...hotelForm, city: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <input type="text" className="form-control" required value={hotelForm.country} onChange={(e) => setHotelForm({ ...hotelForm, country: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label>Address</label>
                <input type="text" className="form-control" required value={hotelForm.address} onChange={(e) => setHotelForm({ ...hotelForm, address: e.target.value })} />
              </div>

              <div className="form-group">
                <label>Image URLs (comma separated)</label>
                <input type="text" className="form-control" placeholder="https://..., https://..." value={hotelForm.images} onChange={(e) => setHotelForm({ ...hotelForm, images: e.target.value })} />
              </div>

              <div className="form-group">
                <label>Amenities (comma separated)</label>
                <input type="text" className="form-control" placeholder="Infinity Pool, Spa, Free Wi-Fi" value={hotelForm.amenities} onChange={(e) => setHotelForm({ ...hotelForm, amenities: e.target.value })} />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <button type="button" onClick={() => setShowHotelModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Save Hotel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Room Create / Edit Modal */}
      {showRoomModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '2rem' }}>
            <h3>{editingRoom ? 'Edit Room' : 'Add New Room'}</h3>

            <form onSubmit={handleSaveRoom} style={{ marginTop: '1.5rem' }}>
              {!editingRoom && (
                <div className="form-group">
                  <label>Belongs to Hotel</label>
                  <select className="form-control" value={roomForm.hotelId} onChange={(e) => setRoomForm({ ...roomForm, hotelId: e.target.value })}>
                    {hotels.map((h) => (
                      <option key={h._id} value={h._id}>{h.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="form-group">
                <label>Room Number / Title</label>
                <input type="text" className="form-control" required placeholder="Suite 301" value={roomForm.roomNumber} onChange={(e) => setRoomForm({ ...roomForm, roomNumber: e.target.value })} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Room Category</label>
                  <select className="form-control" value={roomForm.roomType} onChange={(e) => setRoomForm({ ...roomForm, roomType: e.target.value })}>
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Deluxe">Deluxe</option>
                    <option value="Suite">Suite</option>
                    <option value="Family">Family</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Price Per Night ($)</label>
                  <input type="number" className="form-control" required value={roomForm.pricePerNight} onChange={(e) => setRoomForm({ ...roomForm, pricePerNight: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label>Guest Capacity</label>
                <input type="number" className="form-control" required min="1" value={roomForm.capacity} onChange={(e) => setRoomForm({ ...roomForm, capacity: e.target.value })} />
              </div>

              <div className="form-group">
                <label>Description</label>
                <input type="text" className="form-control" value={roomForm.description} onChange={(e) => setRoomForm({ ...roomForm, description: e.target.value })} />
              </div>

              <div className="form-group">
                <label>Amenities (comma separated)</label>
                <input type="text" className="form-control" placeholder="King Bed, Balcony, Mini Bar" value={roomForm.amenities} onChange={(e) => setRoomForm({ ...roomForm, amenities: e.target.value })} />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <button type="button" onClick={() => setShowRoomModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Save Room</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
