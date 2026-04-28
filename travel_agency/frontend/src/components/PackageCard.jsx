import React from 'react';
import { Link } from 'react-router-dom';
import './PackageCard.css';

const PackageCard = ({ pkg }) => {
  const rating = pkg.rating || 4.5;
  const fullStars = Math.round(rating);

  return (
    <Link to={`/packages/${pkg.slug}`} className="pkg-card tilt-card">
      <div className="pkg-card-img-wrap">
        <img
          src={pkg.coverImage}
          alt={pkg.title}
          className="pkg-card-img"
          loading="lazy"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80'; }}
        />
        {pkg.badge && <span className="pkg-card-badge">{pkg.badge}</span>}
        <div className="pkg-card-img-overlay">
          <span className="pkg-card-duration">✈ {pkg.duration} Days Trip</span>
        </div>
        <div className="pkg-card-cta">Book Now →</div>
      </div>

      <div className="pkg-card-body">
        <div className="pkg-card-meta">
          <span className="pkg-card-category">{pkg.category}</span>
          <span className="pkg-card-group">👥 Max {pkg.groupSize || 15}</span>
        </div>

        <h3 className="pkg-card-title">{pkg.title}</h3>
        <p className="pkg-card-location">📍 {pkg.destination}, {pkg.country}</p>

        {pkg.highlights?.length > 0 && (
          <div className="pkg-card-highlights">
            {pkg.highlights.slice(0, 2).map((h, i) => (
              <span key={i} className="pkg-highlight-tag">✓ {h}</span>
            ))}
          </div>
        )}

        <div className="pkg-card-footer">
          <div className="pkg-card-price">
            <span className="price-from">From</span>
            <span className="price-amount">₹{pkg.price?.toLocaleString('en-IN')}</span>
            <span className="price-per">/ person</span>
          </div>
          <div className="pkg-card-rating">
            <span className="pkg-stars">{'★'.repeat(fullStars)}{'☆'.repeat(5 - fullStars)}</span>
            <span className="pkg-reviews">({pkg.reviewCount || 0})</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PackageCard;
