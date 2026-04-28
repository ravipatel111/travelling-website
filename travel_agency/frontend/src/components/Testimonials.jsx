import React, { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import './Testimonials.css';

const Stars = ({ rating }) => (
  <div className="t-stars">
    {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
  </div>
);

const Testimonials = () => {
  const { data: testimonials, loading } = useFetch('/api/testimonials');
  const [active, setActive] = useState(0);

  if (loading) return (
    <section className="section testimonials-sec">
      <div className="container"><div className="spinner-wrap"><div className="spinner" /></div></div>
    </section>
  );
  if (!testimonials || testimonials.length === 0) return null;

  const prev = () => setActive(i => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive(i => (i + 1) % testimonials.length);

  const t = testimonials[active];

  return (
    <section className="section testimonials-sec">
      <div className="container">
        <div className="testi-layout">
          {/* Left info */}
          <div className="testi-left" data-reveal="left">
            <p className="section-subtitle">Testimonials</p>
            <h2 className="section-title">What People<br />Say About Us</h2>
            <p className="testi-sub">Real stories from real travellers who explored the world with Jadoo.</p>

            <div className="testi-nav">
              <button className="testi-arrow" onClick={prev} aria-label="Previous">←</button>
              <div className="testi-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`testi-dot ${i === active ? 'active' : ''}`}
                    onClick={() => setActive(i)}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button className="testi-arrow" onClick={next} aria-label="Next">→</button>
            </div>
          </div>

          {/* Right — card stack */}
          <div className="testi-cards-wrap" data-reveal="right">
            {/* Background stacked cards */}
            <div className="testi-stack-bg testi-stack-2" />
            <div className="testi-stack-bg testi-stack-1" />

            {/* Active card */}
            <div className="testi-card" key={active}>
              <div className="testi-quote-mark">"</div>
              <p className="testi-text">{t.review}</p>

              <div className="testi-footer">
                <img
                  src={t.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=DF6951&color=fff&size=80`}
                  alt={t.name}
                  className="testi-avatar"
                />
                <div className="testi-author">
                  <strong>{t.name}</strong>
                  <span>{t.role || t.location}</span>
                </div>
                <Stars rating={t.rating} />
              </div>

              {t.packageName && (
                <div className="testi-pkg-tag">✈ {t.packageName}</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
