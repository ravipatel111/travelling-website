import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './PackageDetail.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const WA  = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210';

const PackageDetail = () => {
  const { slug }              = useParams();
  const navigate              = useNavigate();
  const [pkg, setPkg]         = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [openDay, setOpenDay] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true); setError(null);
    fetch(`${API}/api/packages/${slug}`)
      .then(r => { if (!r.ok) throw new Error('Package not found'); return r.json(); })
      .then(d  => { setPkg(d); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [slug]);

  if (loading) return (
    <div className="spinner-wrap" style={{ minHeight: '100vh' }}>
      <div className="spinner" />
    </div>
  );

  if (error || !pkg) return (
    <div className="detail-error">
      <span style={{ fontSize: 64 }}>🗺️</span>
      <h2>Package not found</h2>
      <p>The package you're looking for doesn't exist or has been removed.</p>
      <button className="btn btn-coral" onClick={() => navigate('/packages')}>
        ← Back to All Packages
      </button>
    </div>
  );

  const allImages = pkg.images?.length ? pkg.images : [pkg.coverImage];
  const waMessage = encodeURIComponent(
    `Hi! I'm interested in the "${pkg.title}" package (${pkg.duration} days, ₹${pkg.price?.toLocaleString('en-IN')}). Please send more details.`
  );

  return (
    <div className="detail-page">
      {/* Gallery */}
      <div className="detail-gallery">
        <img
          src={allImages[activeImg]}
          alt={pkg.title}
          className="gallery-main-img"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=80'; }}
        />
        <div className="gallery-gradient" />

        {/* Breadcrumb */}
        <div className="gallery-breadcrumb">
          <div className="container">
            <nav className="breadcrumb-nav">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/packages">Packages</Link>
              <span>/</span>
              <span className="breadcrumb-current">{pkg.title}</span>
            </nav>
          </div>
        </div>

        {/* Thumbnails */}
        {allImages.length > 1 && (
          <div className="gallery-thumbs">
            {allImages.map((img, i) => (
              <button
                key={i}
                className={`gallery-thumb ${i === activeImg ? 'active' : ''}`}
                onClick={() => setActiveImg(i)}
                aria-label={`View image ${i + 1}`}
              >
                <img src={img} alt={`${pkg.title} ${i + 1}`} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main layout */}
      <div className="container">
        <div className="detail-layout">

          {/* ── LEFT: content ── */}
          <div className="detail-main">
            <div className="detail-tags-row">
              <span className="detail-category-badge">{pkg.category}</span>
              {pkg.badge && <span className="detail-special-badge">{pkg.badge}</span>}
              <span className="detail-difficulty">{pkg.difficulty}</span>
            </div>

            <h1 className="detail-title">{pkg.title}</h1>

            <div className="detail-quick-info">
              <span>📍 {pkg.destination}, {pkg.country}</span>
              <span>✈ {pkg.duration} Days</span>
              <span>👥 Max {pkg.groupSize} people</span>
              {pkg.languages?.length > 0 && (
                <span>🌐 {pkg.languages.join(', ')}</span>
              )}
            </div>

            <div className="detail-rating-row">
              <div className="detail-stars">
                {'★'.repeat(Math.round(pkg.rating))}
                {'☆'.repeat(5 - Math.round(pkg.rating))}
              </div>
              <strong className="detail-rating-num">{pkg.rating}</strong>
              <span className="detail-review-count">({pkg.reviewCount} reviews)</span>
            </div>

            {/* Highlights */}
            {pkg.highlights?.length > 0 && (
              <div className="detail-block">
                <h3 className="detail-block-title">✨ Trip Highlights</h3>
                <div className="highlights-grid">
                  {pkg.highlights.map((h, i) => (
                    <div key={i} className="highlight-pill">
                      <span className="hl-icon">✓</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inclusions & Exclusions */}
            {(pkg.inclusions?.length > 0 || pkg.exclusions?.length > 0) && (
              <div className="detail-block incl-excl">
                {pkg.inclusions?.length > 0 && (
                  <div>
                    <h3 className="detail-block-title">✅ What's Included</h3>
                    <ul className="incl-list">
                      {pkg.inclusions.map((item, i) => (
                        <li key={i}>
                          <span className="incl-check">✓</span>{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {pkg.exclusions?.length > 0 && (
                  <div>
                    <h3 className="detail-block-title">❌ Not Included</h3>
                    <ul className="incl-list excl-list">
                      {pkg.exclusions.map((item, i) => (
                        <li key={i}>
                          <span className="excl-cross">✕</span>{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Itinerary */}
            {pkg.itinerary?.length > 0 && (
              <div className="detail-block">
                <h3 className="detail-block-title">🗓 Day-by-Day Itinerary</h3>
                <div className="itinerary-list">
                  {pkg.itinerary.map((day, i) => (
                    <div
                      key={i}
                      className={`itin-item ${openDay === i ? 'open' : ''}`}
                    >
                      <button
                        className="itin-header"
                        onClick={() => setOpenDay(openDay === i ? -1 : i)}
                      >
                        <span className="itin-day-badge">Day {day.day}</span>
                        <span className="itin-day-title">{day.title}</span>
                        <span className="itin-chevron">{openDay === i ? '▲' : '▼'}</span>
                      </button>
                      {openDay === i && (
                        <div className="itin-body">
                          <p>{day.description}</p>
                          {day.meals?.length > 0 && (
                            <div className="itin-meals">
                              {day.meals.map(m => (
                                <span key={m} className="meal-chip">🍽 {m}</span>
                              ))}
                            </div>
                          )}
                          {day.accommodation && (
                            <p className="itin-stay">🏨 {day.accommodation}</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── RIGHT: sticky enquiry card ── */}
          <aside className="detail-sidebar">
            <div className="enquiry-card">
              <div className="eq-header">
                <div>
                  <p className="eq-from">Starting from</p>
                  <div className="eq-price">
                    ₹{pkg.price?.toLocaleString('en-IN')}
                  </div>
                  <p className="eq-per">per person</p>
                </div>
                <div className="eq-rating-block">
                  <strong>{pkg.rating} ⭐</strong>
                  <span>{pkg.reviewCount} reviews</span>
                </div>
              </div>

              <div className="eq-facts">
                <div className="eq-fact">
                  <span>Duration</span><strong>{pkg.duration} Days</strong>
                </div>
                <div className="eq-fact">
                  <span>Max Group</span><strong>{pkg.groupSize} people</strong>
                </div>
                <div className="eq-fact">
                  <span>Difficulty</span><strong>{pkg.difficulty}</strong>
                </div>
                <div className="eq-fact">
                  <span>Languages</span>
                  <strong>{pkg.languages?.join(', ') || 'English'}</strong>
                </div>
              </div>

              <a
                href={`https://wa.me/${WA}?text=${waMessage}`}
                target="_blank" rel="noreferrer"
                className="btn btn-coral eq-cta-btn"
              >
                💬 Enquire on WhatsApp
              </a>
              <a
                href={`tel:${import.meta.env.VITE_AGENCY_PHONE || '+919876543210'}`}
                className="btn btn-outline eq-call-btn"
              >
                📞 Call Us Directly
              </a>

              <p className="eq-disclaimer">
                ✅ No booking required — enquire and we'll plan everything.
              </p>
            </div>

            {/* Share */}
            <div className="share-box">
              <p className="share-label">Share this package</p>
              <div className="share-btns">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(window.location.href)}`}
                  target="_blank" rel="noreferrer" className="share-btn"
                >WhatsApp</a>
                <button
                  className="share-btn"
                  onClick={() => { navigator.clipboard.writeText(window.location.href); }}
                >Copy Link</button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PackageDetail;
