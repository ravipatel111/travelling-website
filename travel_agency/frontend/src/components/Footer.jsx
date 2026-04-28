import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const WA = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">Jadoo.</Link>
          <p className="footer-tagline">
            Your trusted travel partner — crafting unforgettable journeys since 2010.
          </p>
          <div className="footer-socials">
            {[
              { href: 'https://facebook.com', label: 'Facebook', icon: 'f' },
              { href: 'https://instagram.com', label: 'Instagram', icon: '◉' },
              { href: 'https://twitter.com',  label: 'X/Twitter', icon: '𝕏' },
              { href: 'https://youtube.com',  label: 'YouTube',   icon: '▶' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                 className="social-link" aria-label={s.label}>{s.icon}</a>
            ))}
          </div>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h5>Company</h5>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/packages">All Packages</Link></li>
            <li><Link to="/destinations">Destinations</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-col">
          <h5>Categories</h5>
          <ul>
            <li><Link to="/packages?category=Adventure">Adventure Tours</Link></li>
            <li><Link to="/packages?category=Honeymoon">Honeymoon Packages</Link></li>
            <li><Link to="/packages?category=Family">Family Trips</Link></li>
            <li><Link to="/packages?category=Cultural">Cultural Tours</Link></li>
            <li><Link to="/packages?category=Beach">Beach Holidays</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h5>Contact Us</h5>
          <ul className="contact-list">
            <li>📍 123 Travel Street, Morvi, Gujarat 363641</li>
            <li>📞 <a href="tel:+919876543210">+91 98765 43210</a></li>
            <li>📧 <a href="mailto:hello@jadoo.travel">hello@jadoo.travel</a></li>
            <li>🕐 Mon–Sat: 9 AM – 7 PM IST</li>
          </ul>
          <a
            href={`https://wa.me/${WA}?text=${encodeURIComponent('Hi! I want to enquire about a travel package.')}`}
            target="_blank" rel="noreferrer"
            className="footer-wa"
          >
            💬 WhatsApp Us
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Jadoo Travel. All rights reserved.</p>
        <a href="https://github.com/ravipatel111">by ravi patel 🩷</a>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
