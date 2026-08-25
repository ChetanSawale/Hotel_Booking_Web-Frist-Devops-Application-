import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Palmtree, User, LogOut, ShieldAlert, Calendar, Home, Compass, GlassWater, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(255, 255, 255, 0.92)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid #e2e8f0',
      boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.05)',
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '76px',
      }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #0284c7, #0369a1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
          }}>
            <Palmtree size={26} color="#ffffff" />
          </div>
          <div>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.45rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: '#0f172a',
            }}>
              Aura Haven
            </span>
            <span style={{ display: 'block', fontSize: '0.65rem', color: '#0284c7', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700 }}>
              Beachfront Resort & Spa
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: isActive('/') ? '#0284c7' : '#475569',
              fontWeight: isActive('/') ? 700 : 500,
              fontSize: '0.95rem',
              transition: 'color 0.2s',
            }}
          >
            <Home size={18} /> Home
          </Link>

          <Link
            to="/experiences"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: isActive('/experiences') ? '#ea580c' : '#475569',
              fontWeight: isActive('/experiences') ? 700 : 500,
              fontSize: '0.95rem',
              transition: 'color 0.2s',
            }}
          >
            <GlassWater size={18} color={isActive('/experiences') ? '#ea580c' : '#ea580c'} />
            <span>Experiences</span>
            <span style={{
              backgroundColor: '#ffedd5',
              color: '#c2410c',
              fontSize: '0.7rem',
              fontWeight: 800,
              padding: '0.15rem 0.5rem',
              borderRadius: '9999px',
              border: '1px solid #fed7aa',
            }}>
              Open Bar
            </span>
          </Link>

          <Link
            to="/hotels"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: isActive('/hotels') ? '#0d9488' : '#475569',
              fontWeight: isActive('/hotels') ? 700 : 500,
              fontSize: '0.95rem',
              transition: 'color 0.2s',
            }}
          >
            <Compass size={18} /> Beach Resorts
          </Link>

          {user && (
            <Link
              to="/my-bookings"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: isActive('/my-bookings') ? '#16a34a' : '#475569',
                fontWeight: isActive('/my-bookings') ? 700 : 500,
                fontSize: '0.95rem',
                transition: 'color 0.2s',
              }}
            >
              <Calendar size={18} /> My Bookings
            </Link>
          )}

          {isAdmin && (
            <Link
              to="/admin"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: '#b45309',
                fontWeight: 700,
                fontSize: '0.85rem',
                backgroundColor: '#fef3c7',
                padding: '0.35rem 0.85rem',
                borderRadius: '9999px',
                border: '1px solid #fde68a',
              }}
            >
              <ShieldAlert size={16} /> Admin Suite
            </Link>
          )}
        </div>

        {/* User Account / Auth Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <Link
                to="/profile"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  padding: '0.4rem 0.9rem',
                  borderRadius: '9999px',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  backgroundColor: '#0284c7',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                }}>
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#0f172a' }}>
                  {user.name?.split(' ')[0]}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                title="Logout"
                style={{
                  backgroundColor: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#dc2626',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Link
                to="/login"
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '10px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#0f172a',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                }}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '10px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#ffffff',
                  backgroundColor: '#0284c7',
                  boxShadow: '0 4px 14px rgba(2, 132, 199, 0.25)',
                }}
              >
                Book Villa
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
