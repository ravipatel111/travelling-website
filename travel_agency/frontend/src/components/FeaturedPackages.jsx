import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import PackageCard from './PackageCard';
import './FeaturedPackages.css';

const FeaturedPackages = () => {
  const { data: packages, loading, error } = useFetch('/api/packages?featured=true');

  return (
    <section className="section featured-pkgs" style={{ background: 'var(--bg-light)' }}>
      <div className="container">
        <div className="featured-header" data-reveal>
          <div>
            <p className="section-subtitle">Top Selling</p>
            <h2 className="section-title">Our Featured Packages</h2>
          </div>
          <Link to="/packages" className="btn btn-outline see-all-btn">
            View All Packages →
          </Link>
        </div>

        {loading && <div className="spinner-wrap"><div className="spinner" /></div>}

        {error && (
          <p className="fetch-error">Could not load packages. Please try again later.</p>
        )}

        {packages && packages.length > 0 && (
          <div className="featured-grid" data-reveal="stagger">
            {packages.slice(0, 3).map(pkg => (
              <PackageCard key={pkg._id} pkg={pkg} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedPackages;
