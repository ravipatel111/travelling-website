import React from 'react';
import './Services.css';

const services = [
  {
    icon: '🌤️',
    title: 'Weather Insights',
    desc: 'Real-time weather intelligence for every destination — so you always pack right and plan smarter.',
    color: '#FFF8E6',
  },
  {
    icon: '✈️',
    title: 'Best Flight Deals',
    desc: 'We partner with top airlines to secure competitive fares bundled into every travel package.',
    color: '#EBF5FF',
  },
  {
    icon: '🎭',
    title: 'Local Experiences',
    desc: 'Handpicked cultural events, local guides, and authentic once-in-a-lifetime experiences.',
    color: '#FFF0EB',
  },
  {
    icon: '⚙️',
    title: 'Custom Packages',
    desc: 'Every trip tailored to your schedule, budget, and travel style — no generic cookie-cutter tours.',
    color: '#F0FFF4',
  },
];

const Services = () => (
  <section className="section services">
    <div className="container">
      <div className="center" data-reveal>
        <p className="section-subtitle">What We Offer</p>
        <h2 className="section-title">We Offer the Best Services</h2>
        <p className="section-desc">
          From the moment you enquire to the day you return home — we handle every detail.
        </p>
      </div>
      <div className="services-grid" data-reveal="stagger">
        {services.map((s, i) => (
          <div className="service-card" key={i}>
            <div className="service-icon-wrap" style={{ background: s.color }}>
              <span className="service-icon">{s.icon}</span>
            </div>
            <h4 className="service-title">{s.title}</h4>
            <p className="service-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
