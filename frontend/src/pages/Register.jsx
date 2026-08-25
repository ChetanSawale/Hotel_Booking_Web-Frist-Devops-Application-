import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Palmtree, UserPlus, AlertCircle } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('user');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await register(name, email, password, phone, role);
      if (res.success) {
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem 1rem',
      backgroundColor: '#f8fafc',
    }}>
      <div
        className="glass-panel animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '480px',
          padding: '2.5rem',
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 12px 35px -5px rgba(2, 132, 199, 0.12)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #0284c7, #0369a1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem auto',
            boxShadow: '0 4px 14px rgba(2, 132, 199, 0.3)',
          }}>
            <Palmtree size={28} color="#ffffff" />
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.4rem' }}>Create Account</h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Join Aura Haven for exclusive beachfront resort privileges</p>
        </div>

        {error && (
          <div className="alert-error" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label style={{ fontWeight: 600, color: '#0f172a' }}>Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Alex Morgan"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
            />
          </div>

          <div className="form-group">
            <label style={{ fontWeight: 600, color: '#0f172a' }}>Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="alex@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
            />
          </div>

          <div className="form-group">
            <label style={{ fontWeight: 600, color: '#0f172a' }}>Phone Number</label>
            <input
              type="tel"
              className="form-control"
              placeholder="+1 (555) 019-2831"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
            />
          </div>

          <div className="form-group">
            <label style={{ fontWeight: 600, color: '#0f172a' }}>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label style={{ fontWeight: 600, color: '#0f172a' }}>Account Role</label>
            <select
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}
            >
              <option value="user">Guest / Traveler Account</option>
              <option value="admin">Hotel Administrator Account</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', height: '46px', fontSize: '1rem', marginBottom: '1.5rem', backgroundColor: '#0284c7', borderRadius: '10px' }}
          >
            <UserPlus size={18} /> {loading ? 'Creating Account...' : 'Register Account'}
          </button>
        </form>

        <div style={{ textAlign: 'center', fontSize: '0.875rem', color: '#64748b' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#0284c7', fontWeight: 700 }}>
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
