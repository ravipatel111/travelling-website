import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import PackageCard from '../components/PackageCard';
import './DestinationsPage.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Single destination detail view
const DestinationDetail = ({ id }) => {
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${API}/api/destinations/${id}`)
      .then(r => { if (!r.ok) throw new Error('Not found'); return r.json(); })
      .then(d => { setData(d); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [id]);

  if (loading) return <div className="spinner-wrap" style={{ minHeight: 400 }}><div className="spinner" /></div>;
  if (error || !data) return (
    <div className="dest-page" style={{ textAlign: 'center', padding: '140px 24px' }}>
      <h2>Destination not found</h2>
      <Link to="/destinations" className="btn btn-coral" style={{ marginTop: 24, display: 'inline-flex' }}>← All Destinations</Link>
    </div>
  );

  const { destination: dest, packages } = data;

  return (
    <div className="dest-page">
      {/* Hero */}
      <div className="dest-detail-hero" style={{ backgroundImage: `url(${dest.coverImage})` }}>
        <div className="dest-detail-overlay">
          <div className="container">
            <nav className="dest-breadcrumb">
              <Link to="/">Home</Link> <span>/</span>
              <Link to="/destinations">Destinations</Link> <span>/</span>
              <span>{dest.name}</span>
            </nav>
            <h1 className="dest-detail-title">{dest.name}</h1>
            <p className="dest-detail-country">📍 {dest.country} · {dest.continent}</p>
            <div className="dest-detail-tags">
              {dest.climate && <span>🌡 {dest.climate} Climate</span>}
              {dest.bestTimeToVisit && <span>🗓 Best time: {dest.bestTimeToVisit}</span>}
              <span>✈ {dest.packageCount} Packages Available</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 60, paddingBottom: 100 }}>
        {dest.description && (
          <div className="dest-about">
            <h2 style={{ marginBottom: 16 }}>About {dest.name}</h2>
            <p style={{ color: 'var(--text-light)', fontSize: 16, lineHeight: 1.8, maxWidth: 720 }}>{dest.description}</p>
          </div>
        )}

        <h2 style={{ margin: '48px 0 32px' }}>Packages in {dest.name}</h2>
        {packages?.length > 0 ? (
          <div className="dest-pkg-grid">
            {packages.map(pkg => <PackageCard key={pkg._id} pkg={pkg} />)}
          </div>
        ) : (
          <p style={{ color: 'var(--text-light)' }}>No packages available for this destination yet.</p>
        )}
      </div>
    </div>
  );
};

// All destinations listing
const AllDestinations = () => {
  const { data: destinations, loading, error } = useFetch('/api/destinations');

  return (
    <div className="dest-page">
      <div className="dest-page-hero">
        <div className="container">
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>Explore the World</p>
          <h1 className="dest-page-title">Our Destinations</h1>
          <p className="dest-page-desc">From European capitals to tropical islands — find your next adventure.</p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 60, paddingBottom: 100 }}>
        {loading && <div className="spinner-wrap" style={{ minHeight: 300 }}><div className="spinner" /></div>}
        {error   && <p className="fetch-error">Could not load destinations. Please try again.</p>}

        {destinations && (
          <div className="dest-full-grid">
            {destinations.map(dest => (
              <Link to={`/destinations/${dest._id}`} key={dest._id} className="dest-full-card">
                <div className="dest-full-img-wrap">
                  <img src={dest.coverImage} alt={dest.name} className="dest-full-img" loading="lazy" />
                </div>
                <div className="dest-full-body">
                  <div className="dest-full-top">
                    <h3 className="dest-full-name">{dest.name}</h3>
                    <span className="dest-continent">{dest.continent}</span>
                  </div>
                  <p className="dest-full-country">📍 {dest.country}</p>
                  <p className="dest-full-desc">{dest.description}</p>
                  <div className="dest-full-meta">
                    {dest.bestTimeToVisit && <span>🗓 Best: {dest.bestTimeToVisit}</span>}
                    {dest.climate && <span>🌡 {dest.climate}</span>}
                  </div>
                  <div className="dest-full-footer">
                    <span className="dest-pkg-count">{dest.packageCount} Packages</span>
                    <span className="dest-full-cta">View →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Route switcher — shows detail if :id present, else shows grid
const DestinationsPage = () => {
  const { id } = useParams();
  return id ? <DestinationDetail id={id} /> : <AllDestinations />;
};

export default DestinationsPage;
