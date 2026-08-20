import React from 'react';
import { Link } from 'react-router-dom';
import { Hotel, Mail, ShieldCheck, Award, HeartHandshake } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      background: '#070a12',
      borderTop: '1px solid var(--border-subtle)',
      padding: '4rem 0 2rem 0',
      marginTop: '5rem',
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
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, var(--accent-primary), #4338ca)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Hotel size={20} color="#ffffff" />
              </div>
              <span style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.25rem',
                fontWeight: 800,
                color: '#fff',
              }}>
                LuxeHaven
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Curating world-class luxury hotels, private villas, and boutique retreats with instant real-time booking confirmation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '1rem' }}>Explore</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li><Link to="/hotels" style={{ transition: 'color 0.2s' }}>All Luxury Hotels</Link></li>
              <li><Link to="/hotels?city=Paris" style={{ transition: 'color 0.2s' }}>Paris Collection</Link></li>
              <li><Link to="/hotels?city=Malibu" style={{ transition: 'color 0.2s' }}>Malibu Ocean Villas</Link></li>
              <li><Link to="/hotels?city=Zermatt" style={{ transition: 'color 0.2s' }}>Swiss Alpine Lodges</Link></li>
            </ul>
          </div>

          {/* Trust Guarantees */}
          <div>
            <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '1rem' }}>Why Book With Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={18} color="var(--accent-primary)" />
                <span>Zero Double-Booking Guarantee</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={18} color="var(--gold-accent)" />
                <span>Best Rate Assurance</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HeartHandshake size={18} color="#10b981" />
                <span>24/7 VIP Concierge Support</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '1rem' }}>Exclusive Offers</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
              Subscribe to receive private luxury travel deals and seasonal discounts.
            </p>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                style={{ fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}
              />
              <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '1.5rem',
          textAlign: 'center',
          fontSize: '0.85rem',
          color: 'var(--text-dim)',
        }}>
          © {new Date().getFullYear()} LuxeHaven Hotels & Resorts Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
