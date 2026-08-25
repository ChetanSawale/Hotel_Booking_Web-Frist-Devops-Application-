import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles, Compass, GlassWater } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1920&q=80',
    subtitle: 'Beachfront Paradise Sanctuary',
    title: 'Experience Oceanfront Luxury & Endless Horizons',
    description: 'Immerse yourself in private turquoise lagoons, white sand beaches, and 5-star butler service.',
    ctaText: 'Explore Ocean Suites',
    ctaLink: '/hotels',
    secondaryText: 'View Experiences',
    secondaryLink: '/experiences',
    badgeIcon: Compass,
    badgeText: 'Malibu Shores & French Polynesia',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1920&q=80',
    subtitle: 'Exclusive Sunset Lounge',
    title: 'Beachfront Open Bar & Live Music Cabanas',
    description: 'Sip handcrafted cocktails, listen to ocean acoustic sessions, and relax by beachside fire pits.',
    ctaText: 'Discover Open Bar & Music',
    ctaLink: '/experiences',
    secondaryText: 'Book a Villa',
    secondaryLink: '/hotels',
    badgeIcon: GlassWater,
    badgeText: 'Open Bar & Sunset Vibes',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80',
    subtitle: 'Overwater Sanctuary',
    title: 'Glass-Floor Bungalows & Coral Lagoon Access',
    description: 'Step off your private teakwood balcony straight into warm tropical lagoon waters.',
    ctaText: 'View Overwater Villas',
    ctaLink: '/hotels',
    secondaryText: 'Explore Water Sports',
    secondaryLink: '/experiences',
    badgeIcon: Sparkles,
    badgeText: 'Private Lagoon Access',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1920&q=80',
    subtitle: 'Mediterranean Cliffside Resort',
    title: 'Amalfi Coast Beach Club & Yacht Charters',
    description: 'Panoramic Italian coastline views, private sea access, fine Mediterranean dining, and wine cellar.',
    ctaText: 'Reserve Amalfi Stay',
    ctaLink: '/hotels',
    secondaryText: 'Yacht Charters',
    secondaryLink: '/experiences',
    badgeIcon: Compass,
    badgeText: 'Amalfi Coast Luxury',
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[currentSlide];
  const BadgeIcon = slide.badgeIcon;

  return (
    <div style={{ position: 'relative', width: '100%', height: '85vh', minHeight: '560px', overflow: 'hidden', backgroundColor: '#0f172a' }}>
      {/* Slide Background Images */}
      {slides.map((s, index) => (
        <div
          key={s.id}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.75) 0%, rgba(15, 23, 42, 0.4) 60%, rgba(15, 23, 42, 0.2) 100%), url(${s.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: index === currentSlide ? 1 : 0,
            transform: index === currentSlide ? 'scale(1)' : 'scale(1.06)',
            transition: 'opacity 1s ease-in-out, transform 6s ease-out',
            zIndex: 1,
          }}
        />
      ))}

      {/* Content Overlay */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          color: '#ffffff',
          paddingTop: '2rem',
        }}
      >
        <div style={{ maxWidth: '720px' }} className="animate-fade-in" key={slide.id}>
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              padding: '0.4rem 1rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: '600',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              marginBottom: '1.25rem',
              border: '1px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            <BadgeIcon size={16} color="#38bdf8" />
            <span>{slide.badgeText}</span>
          </div>

          {/* Subtitle */}
          <p
            style={{
              color: '#38bdf8',
              fontSize: '1.1rem',
              fontWeight: '600',
              marginBottom: '0.5rem',
              letterSpacing: '0.02em',
            }}
          >
            {slide.subtitle}
          </p>

          {/* Headline */}
          <h1
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              lineHeight: 1.15,
              fontWeight: 800,
              color: '#ffffff',
              marginBottom: '1.25rem',
              textShadow: '0 2px 10px rgba(0,0,0,0.3)',
            }}
          >
            {slide.title}
          </h1>

          {/* Description */}
          <p
            style={{
              fontSize: '1.15rem',
              color: '#e2e8f0',
              marginBottom: '2rem',
              lineHeight: 1.6,
              maxWidth: '620px',
            }}
          >
            {slide.description}
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link
              to={slide.ctaLink}
              className="btn-primary"
              style={{
                fontSize: '1rem',
                padding: '0.85rem 1.8rem',
                backgroundColor: '#0284c7',
                borderRadius: '10px',
              }}
            >
              {slide.ctaText}
            </Link>
            <Link
              to={slide.secondaryLink}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.85rem 1.8rem',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                color: '#ffffff',
                fontWeight: '600',
                transition: 'all 0.2s ease',
              }}
            >
              {slide.secondaryText}
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        aria-label="Previous Slide"
        style={{
          position: 'absolute',
          top: '50%',
          left: '1.5rem',
          transform: 'translateY(-50%)',
          zIndex: 3,
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          color: '#ffffff',
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={handleNext}
        aria-label="Next Slide"
        style={{
          position: 'absolute',
          top: '50%',
          right: '1.5rem',
          transform: 'translateY(-50%)',
          zIndex: 3,
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          color: '#ffffff',
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          display: 'flex',
          gap: '0.75rem',
        }}
      >
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            style={{
              width: idx === currentSlide ? '32px' : '10px',
              height: '10px',
              borderRadius: '9999px',
              backgroundColor: idx === currentSlide ? '#38bdf8' : 'rgba(255, 255, 255, 0.4)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
