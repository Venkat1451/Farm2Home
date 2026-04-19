import React from 'react';

const supportOptions = [
  {
    title: 'Consumer Support',
    description: 'Get help with orders, payments, or deliveries',
    email: 'support@farm2home.com',
    phone: '+91 98765 43210',
    hours: 'Mon - Sat, 9am - 8pm'
  },
  {
    title: 'Farmer Success Team',
    description: 'Onboarding, listings, and payout assistance',
    email: 'farmers@farm2home.com',
    phone: '+91 91234 56780',
    hours: 'Mon - Sat, 8am - 6pm'
  },
  {
    title: 'Live Chat',
    description: 'Chat with our support team in real-time',
    email: 'chat@farm2home.com',
    phone: 'In-app chat coming soon',
    hours: '24/7 Priority Support'
  }
];

const Support = () => {
  return (
    <div className="support-container">
      <div className="support-header">
        <h1>We are here to help</h1>
        <p>Whether you are buying or selling, our support teams keep your experience smooth.</p>
      </div>

      <div className="support-grid">
        {supportOptions.map(option => (
          <div className="support-card" key={option.title}>
            <h2>{option.title}</h2>
            <p>{option.description}</p>
            <div className="support-meta">
              <div>
                <span className="support-label">Email</span>
                <a href={`mailto:${option.email}`}>{option.email}</a>
              </div>
              <div>
                <span className="support-label">Phone</span>
                <a href={`tel:${option.phone.replace(/[^\d+]/g, '')}`}>{option.phone}</a>
              </div>
              <div>
                <span className="support-label">Hours</span>
                <p>{option.hours}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="support-cta">
        <h2>Need urgent assistance?</h2>
        <p>Call our hotline at +91 90000 11111 or email help@farm2home.com.</p>
      </div>
    </div>
  );
};

export default Support;
