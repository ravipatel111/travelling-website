import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setLoaded(true); }, []);

  return (
    <section className="hero">
      {/* Decorative blobs */}
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />

      {/* Floating particles */}
      <div className="hero-particle hero-particle-1" />
      <div className="hero-particle hero-particle-2" />
      <div className="hero-particle hero-particle-3" />
      <div className="hero-particle hero-particle-4" />

      <div className="container hero-container">
        {/* Left content */}
        <div className={`hero-content ${loaded ? 'hero-loaded' : ''}`}>
          <span className="hero-eyebrow">✈ Best Destinations Around the World</span>

          <h1 className="hero-title">
            <span className="word">Travel,&nbsp;</span>
            <span className="word hero-highlight">enjoy</span>
            <span className="word">&nbsp;and</span>
            <br />
            <span className="word">live a</span>
            <span className="word">&nbsp;new full life</span>
          </h1>

          <p className="hero-desc">
            Discover handcrafted packages across Europe, Asia and beyond.
            Every detail planned, every moment unforgettable.
          </p>

          <div className="hero-actions">
            <Link to="/packages" className="btn btn-primary">
              Find My Trip →
            </Link>
            <Link to="/about" className="btn-play-wrap">
              <span className="play-btn" aria-hidden="true">▶</span>
              <span className="play-label">Watch our story</span>
            </Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>500+</strong>
              <span>Packages</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>20k+</strong>
              <span>Happy Travellers</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>50+</strong>
              <span>Destinations</span>
            </div>
          </div>
        </div>

        {/* Right visual */}
        <div className={`hero-visual ${loaded ? 'hero-loaded' : ''}`}>
          <div className="hero-img-blob" />
          <img
            src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=640&q=80"
            alt="Happy traveller"
            className="hero-img"
          />

          <div className="hero-float-card hero-card-left">
            <span className="float-icon">🏖️</span>
            <div>
              <strong>50+</strong>
              <p>Trips booked today</p>
            </div>
          </div>

          <div className="hero-float-card hero-card-right">
            <span className="float-icon">⭐</span>
            <div>
              <strong>4.9 / 5</strong>
              <p>Average rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint — bouncing chevron */}
      <div className="hero-scroll">
        <span className="scroll-chevron">⌄</span>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
