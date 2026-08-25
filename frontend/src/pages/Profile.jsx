import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Lock, Save, CheckCircle, AlertCircle } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [password, setPassword] = useState('');

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    setLoading(true);

    try {
      const data = { name, email, phone };
      if (password) data.password = password;

      const res = await updateProfile(data);
      if (res.success) {
        setSuccess('Profile updated successfully!');
        setPassword('');
      }
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="theme-profile" style={{ backgroundColor: '#f0fdf4', minHeight: '100vh', padding: '3rem 0' }}>
      <div className="container" style={{ maxWidth: '650px' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.4rem' }}>User Profile</h1>
          <p style={{ color: '#64748b', fontSize: '1.05rem' }}>Manage your resort member details and authentication credentials</p>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '2.5rem',
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            border: '1px solid #bbf7d0',
            boxShadow: '0 4px 20px -2px rgba(22, 163, 74, 0.08)',
          }}
        >
          {success && <div className="alert-success" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={16} /> {success}</div>}
          {error && <div className="alert-error" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><AlertCircle size={16} /> {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: '#0f172a' }}>
                <User size={16} color="#16a34a" /> Full Name
              </label>
              <input
                type="text"
                className="form-control"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
              />
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: '#0f172a' }}>
                <Mail size={16} color="#16a34a" /> Email Address
              </label>
              <input
                type="email"
                className="form-control"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
              />
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: '#0f172a' }}>
                <Phone size={16} color="#16a34a" /> Phone Number
              </label>
              <input
                type="tel"
                className="form-control"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.75rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: '#0f172a' }}>
                <Lock size={16} color="#16a34a" /> New Password (leave blank to keep unchanged)
              </label>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', height: '46px', backgroundColor: '#16a34a', borderRadius: '10px' }}
            >
              <Save size={18} /> {loading ? 'Saving Changes...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
