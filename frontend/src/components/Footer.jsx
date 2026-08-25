import React from 'react';
import { Link } from 'react-router-dom';
import { Palmtree, Mail, ShieldCheck, Award, HeartHandshake, GlassWater, Music } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#ffffff',
      borderTop: '1px solid #e2e8f0',
      padding: '4rem 0 2rem 0',
      marginTop: '4rem',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem',
        }}>
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)',
              }}>
                <Palmtree size={22} color="#ffffff" />
              </div>
              <span style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                fontWeight: 800,
                color: '#0f172a',
              }}>
                Aura Haven
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: '1.6' }}>
              Premier beachfront luxury resort, overwater villas, beachfront open bar, vinyl music lounges, and private ocean adventures.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '1rem', color: '#0f172a', fontWeight: 700, marginBottom: '1rem' }}>Resort & Experiences</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: '#475569' }}>
              <li><Link to="/experiences" style={{ color: '#ea580c', fontWeight: 600 }}>🍹 Beachfront Open Bar</Link></li>
              <li><Link to="/experiences" style={{ color: '#ea580c', fontWeight: 600 }}>🎶 Vinyl Music Lounge</Link></li>
              <li><Link to="/experiences">🚤 Sunset Yacht Cruises</Link></li>
              <li><Link to="/experiences">🧘 Overwater Hydro Spa</Link></li>
              <li><Link to="/hotels">🌴 All Beach Resorts</Link></li>
            </ul>
          </div>

          {/* Trust Guarantees */}
          <div>
            <h4 style={{ fontSize: '1rem', color: '#0f172a', fontWeight: 700, marginBottom: '1rem' }}>Why Guest Love Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.85rem', color: '#475569' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={18} color="#0284c7" />
                <span>Verified Direct Oceanfront Views</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={18} color="#d97706" />
                <span>Unlimited Resort Guest Open Bar</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HeartHandshake size={18} color="#16a34a" />
                <span>24/7 Personal Butler Service</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ fontSize: '1rem', color: '#0f172a', fontWeight: 700, marginBottom: '1rem' }}>Beach Resort Club</h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.8rem' }}>
              Subscribe for private villa offers, complimentary champagne upgrades, and seasonal event invites.
            </p>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                style={{ fontSize: '0.85rem', padding: '0.5rem 0.75rem', borderColor: '#cbd5e1' }}
              />
              <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', backgroundColor: '#0284c7' }}>
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid #e2e8f0',
          paddingTop: '1.5rem',
          textAlign: 'center',
          fontSize: '0.85rem',
          color: '#94a3b8',
        }}>
          © {new Date().getFullYear()} Aura Haven Beachfront Resort & Spa. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
