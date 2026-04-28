import React from 'react';
import './About.css';

const team = [
  { name: 'Arjun Patel', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80', bio: '15+ years crafting unforgettable journeys across 60 countries.' },
  { name: 'Priya Shah', role: 'Head of Packages', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80', bio: 'Luxury travel specialist with an eye for the finest experiences.' },
  { name: 'Rohan Mehta', role: 'Customer Experience', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80', bio: 'Ensures every traveller feels looked after from first call to homecoming.' },
];

const stats = [
  { num: '14+', label: 'Years in Business' },
  { num: '20k+', label: 'Happy Travellers' },
  { num: '50+', label: 'Destinations' },
  { num: '500+', label: 'Packages Offered' },
];

const About = () => (
  <div className="about-page">
    {/* Hero */}
    <div className="about-hero">
      <div className="container">
        <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>Our Story</p>
        <h1 className="about-hero-title">We Live & Breathe Travel</h1>
        <p className="about-hero-desc">Founded in Morvi, Gujarat — Jadoo Travel has been turning travel dreams into real memories since 2010.</p>
      </div>
    </div>

    <div className="container">
      {/* Mission */}
      <div className="about-mission">
        <div className="mission-img-wrap">
          <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=700&q=80" alt="Travel" />
        </div>
        <div className="mission-content">
          <p className="section-subtitle">Our Mission</p>
          <h2 className="section-title">Making the World<br />Accessible to Everyone</h2>
          <p style={{ color: 'var(--text-light)', fontSize: 16, lineHeight: 1.8, marginBottom: 24 }}>
            We believe every person deserves to experience the magic of travel. That's why we create
            packages for every budget, every interest, and every style — from solo backpackers
            to luxury honeymoon couples.
          </p>
          <p style={{ color: 'var(--text-light)', fontSize: 16, lineHeight: 1.8 }}>
            Our team personally visits every destination we sell. We don't just plan trips — we
            live them first so your experience is nothing short of exceptional.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="about-stats">
        {stats.map((s, i) => (
          <div className="about-stat" key={i}>
            <strong>{s.num}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Team */}
      <div className="about-team">
        <div className="center" style={{ marginBottom: 48 }}>
          <p className="section-subtitle">The People Behind Jadoo</p>
          <h2 className="section-title">Meet Our Team</h2>
        </div>
        <div className="team-grid">
          {team.map((m, i) => (
            <div className="team-card" key={i}>
              <img src={m.img} alt={m.name} className="team-img" />
              <h4 className="team-name">{m.name}</h4>
              <p className="team-role">{m.role}</p>
              <p className="team-bio">{m.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why us */}
      <div className="why-us">
        <div className="center" style={{ marginBottom: 48 }}>
          <p className="section-subtitle">Why Choose Jadoo</p>
          <h2 className="section-title">What Sets Us Apart</h2>
        </div>
        <div className="why-grid">
          {[
            { icon: '🛡️', title: 'Fully Transparent', desc: 'No hidden charges, no surprises. Every cost is clearly laid out before you decide.' },
            { icon: '🤝', title: 'Dedicated Support', desc: '24/7 support from our team throughout your trip — we\'re always just a call away.' },
            { icon: '🌍', title: 'Local Expertise', desc: 'Our destination specialists live in the places you visit, giving you insider access.' },
            { icon: '💰', title: 'Best Price Promise', desc: 'We match competitors\' prices and offer flexible payment options to suit your budget.' },
          ].map((w, i) => (
            <div className="why-card" key={i}>
              <span className="why-icon">{w.icon}</span>
              <h4>{w.title}</h4>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default About;
