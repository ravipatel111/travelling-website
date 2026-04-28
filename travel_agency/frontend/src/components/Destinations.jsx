import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import './Destinations.css';

const DestinationsSection = () => {
  const { data: destinations, loading, error } = useFetch('/api/destinations?featured=true');

  return (
    <section className="section destinations-sec">
      <div className="container">
        <div className="center" data-reveal>
          <p className="section-subtitle">Great Places</p>
          <h2 className="section-title">Top Destinations</h2>
          <p className="section-desc">Explore our most popular destinations loved by thousands of travellers every year.</p>
        </div>

        {loading && <div className="spinner-wrap"><div className="spinner" /></div>}
        {error && <p className="fetch-error">Could not load destinations.</p>}

        {destinations && (
        <div className="dest-grid" data-reveal="stagger">
            {destinations.slice(0, 4).map(dest => (
              <Link to={`/destinations/${dest._id}`} key={dest._id} className="dest-card tilt-card">
                <img src={dest.coverImage} alt={dest.name} className="dest-img" loading="lazy" />
                <div className="dest-overlay">
                  <div className="dest-info">
                    <h4 className="dest-name">{dest.name}</h4>
                    <p className="dest-country">{dest.country}</p>
                    <span className="dest-count">{dest.packageCount} Packages</span>
                    <div className="dest-explore">Explore →</div>
                  </div>
                </div>
                {dest.bestTimeToVisit && (
                  <span className="dest-season">🗓 {dest.bestTimeToVisit}</span>
                )}
              </Link>
            ))}
          </div>
        )}

        <div className="center" style={{ marginTop: 48 }}>
          <Link to="/destinations" className="btn btn-coral">View All Destinations →</Link>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
