import React, { useState } from 'react';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent]   = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setSent(true);
    setEmail('');
    setError('');
  };

  return (
    <section className="newsletter-sec">
      <div className="container">
        <div className="nl-box">
          <div className="nl-deco nl-deco-1">✈</div>
          <div className="nl-deco nl-deco-2">🌍</div>

          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Stay Updated
          </p>
          <h2 className="nl-title">Get Exclusive Travel Deals<br />in Your Inbox</h2>
          <p className="nl-desc">
            Join 10,000+ travellers who get early access to limited offers and destination guides.
          </p>

          {sent ? (
            <div className="nl-success">
              🎉 You're on the list! Watch your inbox for great deals.
            </div>
          ) : (
            <>
              <form className="nl-form" onSubmit={handleSubmit} noValidate>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  className={error ? 'nl-input-error' : ''}
                  required
                />
                <button type="submit" className="btn btn-primary nl-btn">
                  Subscribe →
                </button>
              </form>
              {error && <p className="nl-error">{error}</p>}
            </>
          )}

          <p className="nl-note">🔒 No spam, ever. Unsubscribe with one click.</p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
