import React, { useState } from 'react';
import './Contact.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const WA  = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210';

const INTERESTS = ['Adventure Tours', 'Beach Holidays', 'Honeymoon Packages', 'Family Trips', 'Cultural Tours', 'Other'];

const Contact = () => {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', interest: '', message: '' });
  const [status, setStatus]   = useState(null); // 'loading' | 'success' | 'error'
  const [errMsg, setErrMsg]   = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('loading'); setErrMsg('');
    try {
      const res  = await fetch(`${API}/api/contact`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.errors?.[0]?.msg || data.msg || 'Submission failed');
      setStatus('success');
      setForm({ name: '', email: '', phone: '', interest: '', message: '' });
    } catch (err) {
      setStatus('error'); setErrMsg(err.message);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="container">
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>Get in Touch</p>
          <h1 className="contact-hero-title">Let's Plan Your<br />Dream Trip</h1>
          <p className="contact-hero-desc">Our travel experts are ready to craft the perfect package for you.</p>
        </div>
      </div>

      <div className="container">
        <div className="contact-layout">
          {/* Info side */}
          <div className="contact-info">
            <h2 className="section-title">Contact Information</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: 36, lineHeight: 1.8 }}>
              Reach us any way you prefer. We typically respond within 2 hours on business days.
            </p>

            <div className="info-items">
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Our Office</strong>
                  <p>123 Travel Street, Morvi, Gujarat 363641, India</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <strong>Phone</strong>
                  <p><a href="tel:+919876543210">+91 98765 43210</a></p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📧</span>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:hello@jadoo.travel">hello@jadoo.travel</a></p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">🕐</span>
                <div>
                  <strong>Working Hours</strong>
                  <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${WA}?text=${encodeURIComponent('Hi! I want to enquire about travel packages.')}`}
              target="_blank" rel="noreferrer"
              className="btn btn-coral wa-contact-btn"
            >
              💬 Chat on WhatsApp
            </a>
          </div>

          {/* Form side */}
          <div className="contact-form-wrap">
            {status === 'success' ? (
              <div className="form-success">
                <span className="success-icon">🎉</span>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. Our team will contact you within 2 hours.</p>
                <button className="btn btn-coral" onClick={() => setStatus(null)}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h3 className="form-title">Send Us a Message</h3>

                {status === 'error' && (
                  <div className="form-err">⚠ {errMsg}</div>
                )}

                <div className="form-row">
                  <div className="field-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" placeholder="Your full name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="field-group">
                    <label>Email Address *</label>
                    <input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="field-group">
                    <label>Phone Number</label>
                    <input type="tel" name="phone" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="field-group">
                    <label>Travel Interest</label>
                    <select name="interest" value={form.interest} onChange={handleChange}>
                      <option value="">Select category</option>
                      {INTERESTS.map(i => <option key={i} value={i}>{i}</option>)}
                    </select>
                  </div>
                </div>
                <div className="field-group">
                  <label>Your Message *</label>
                  <textarea
                    name="message" rows={5}
                    placeholder="Tell us about your dream trip — destination, dates, group size, budget..."
                    value={form.message} onChange={handleChange} required minLength={10}
                  />
                </div>

                <button type="submit" className="btn btn-coral form-submit" disabled={status === 'loading'}>
                  {status === 'loading' ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
