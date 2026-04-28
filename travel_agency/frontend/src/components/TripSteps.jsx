import React from 'react';
import './TripSteps.css';

const steps = [
  {
    num: '01',
    icon: '🔍',
    title: 'Choose a Destination',
    desc: 'Browse our handpicked packages or search by destination, budget, or duration to find your perfect trip.',
  },
  {
    num: '02',
    icon: '📞',
    title: 'Contact Our Team',
    desc: 'Reach out via WhatsApp or our contact form. Our travel experts tailor every detail to your needs.',
  },
  {
    num: '03',
    icon: '✈️',
    title: 'Enjoy Your Journey',
    desc: 'Everything is confirmed and planned. Just pack your bags and create memories that last a lifetime.',
  },
];

const TripSteps = () => (
  <section className="section tripsteps">
    <div className="container">
      <div className="center">
        <p className="section-subtitle">Simple Process</p>
        <h2 className="section-title">Book Your Next Trip<br />in 3 Easy Steps</h2>
        <p className="section-desc">No complex bookings, no hidden fees. Just a simple enquiry and we handle everything.</p>
      </div>
      <div className="steps-grid">
        {steps.map((s, i) => (
          <div className="step-card" key={i}>
            <div className="step-num">{s.num}</div>
            <div className="step-icon-wrap">{s.icon}</div>
            <h4 className="step-title">{s.title}</h4>
            <p className="step-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TripSteps;
