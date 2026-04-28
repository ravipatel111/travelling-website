import React, { useState, useEffect, useCallback, useRef } from 'react';
import PackageCard from '../components/PackageCard';
import './Packages.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const CATEGORIES = ['All', 'Adventure', 'Family', 'Honeymoon', 'Cultural', 'Beach', 'Wildlife', 'City', 'Pilgrimage'];
const DURATIONS  = [
  { label: 'Any duration', val: '' },
  { label: 'Up to 5 days', val: 5 },
  { label: 'Up to 10 days', val: 10 },
  { label: 'Up to 15 days', val: 15 },
  { label: '15+ days', val: 30 },
];
const SORTS = [
  { label: 'Newest First', val: '' },
  { label: 'Price: Low → High', val: 'price_asc' },
  { label: 'Price: High → Low', val: 'price_desc' },
  { label: 'Top Rated', val: 'rating' },
];

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [search, setSearch]     = useState('');
  const [category, setCategory] = useState('All');
  const [duration, setDuration] = useState('');
  const [sort, setSort]         = useState('');
  const debounceRef             = useRef(null);

  const fetchPackages = useCallback(async (searchVal, catVal, durVal, sortVal) => {
    setLoading(true); setError(null);
    const params = new URLSearchParams();
    if (searchVal)          params.set('search', searchVal);
    if (catVal !== 'All')   params.set('category', catVal);
    if (durVal)             params.set('duration', durVal);
    if (sortVal)            params.set('sort', sortVal);
    try {
      const res  = await fetch(`${API}/api/packages?${params}`);
      if (!res.ok) throw new Error('Failed to load packages');
      const data = await res.json();
      setPackages(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounce search, immediate for other filters
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchPackages(search, category, duration, sort);
    }, search ? 400 : 0);
    return () => clearTimeout(debounceRef.current);
  }, [search, category, duration, sort, fetchPackages]);

  const clearFilters = () => {
    setSearch(''); setCategory('All'); setDuration(''); setSort('');
  };

  const hasFilters = search || category !== 'All' || duration || sort;

  return (
    <div className="packages-page">
      <div className="pkg-page-hero">
        <div className="container">
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>Handpicked Trips</p>
          <h1 className="pkg-page-title">All Travel Packages</h1>
          <p className="pkg-page-desc">
            {!loading && packages.length > 0
              ? `${packages.length} unique experiences crafted just for you`
              : 'Discover unique travel experiences crafted just for you'}
          </p>
        </div>
      </div>

      <div className="container">
        <div className="filters-bar">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search destination, country..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')}>✕</button>
            )}
          </div>

          <select value={duration} onChange={e => setDuration(e.target.value)} className="filter-select">
            {DURATIONS.map(d => <option key={d.val} value={d.val}>{d.label}</option>)}
          </select>

          <select value={sort} onChange={e => setSort(e.target.value)} className="filter-select">
            {SORTS.map(s => <option key={s.val} value={s.val}>{s.label}</option>)}
          </select>

          {hasFilters && (
            <button className="btn-clear" onClick={clearFilters}>✕ Clear</button>
          )}
        </div>

        <div className="cat-pills">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`cat-pill ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && (
          <div className="spinner-wrap" style={{ minHeight: 320 }}>
            <div className="spinner" />
          </div>
        )}

        {!loading && error && (
          <div className="pkg-error">
            <span>⚠️</span>
            <p>{error}</p>
            <button className="btn btn-coral" onClick={() => fetchPackages(search, category, duration, sort)}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && packages.length === 0 && (
          <div className="pkg-empty">
            <span className="empty-icon">🗺️</span>
            <h3>No packages found</h3>
            <p>Try adjusting your filters or search a different destination.</p>
            <button className="btn btn-outline" onClick={clearFilters}>Clear All Filters</button>
          </div>
        )}

        {!loading && !error && packages.length > 0 && (
          <>
            <p className="results-count">
              {packages.length} package{packages.length !== 1 ? 's' : ''} found
              {hasFilters && <button className="clear-inline" onClick={clearFilters}>Clear filters</button>}
            </p>
            <div className="pkg-grid">
              {packages.map(pkg => <PackageCard key={pkg._id} pkg={pkg} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Packages;
