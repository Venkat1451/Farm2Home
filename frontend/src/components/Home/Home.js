import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Fresh from Farm to Your Table</h1>
          <p className="hero-caption">Plant hope for Tomorrow</p>
          <p>Connect directly with local farmers and get the freshest produce delivered to your doorstep.</p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary btn-large">
              Browse Products
            </Link>
            {!isAuthenticated && (
              <Link to="/register" className="btn btn-outline btn-large">
                Join Now
              </Link>
            )}
          </div>
        </div>
        <div className="hero-image">
          <div className="placeholder-image">
            🌱🥕🍅🌽
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Farm2Home?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Direct Delivery</h3>
            <p>Get fresh produce delivered directly from local farms to your doorstep.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌿</div>
            <h3>Fresh & Organic</h3>
            <p>Support local farmers who use sustainable and organic farming practices.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Fair Prices</h3>
            <p>Cut out the middleman and enjoy fair prices for both farmers and consumers.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Community Support</h3>
            <p>Support your local farming community and strengthen local food systems.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Browse Products</h3>
            <p>Browse through fresh produce from local farmers in your area.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Add to Cart</h3>
            <p>Select the products you want and add them to your cart.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Place Order</h3>
            <p>Checkout and place your order with your preferred delivery options.</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Fresh Delivery</h3>
            <p>Receive your fresh produce directly from the farm.</p>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="support">
        <h2>Need Support?</h2>
        <p>For any queries or assistance, contact our admin team:</p>
        <div className="support-info">
          <div className="support-item">
            <div className="support-icon">📞</div>
            <div className="support-details">
              <h3>Admin Contact</h3>
              <p>Call us for immediate assistance</p>
              <a href="tel:7671014068" className="contact-number">📞 7671014068</a>
            </div>
          </div>
          <div className="support-item">
            <div className="support-icon">💬</div>
            <div className="support-details">
              <h3>24/7 Support</h3>
              <p>Available for farmers and consumers</p>
              <a href="https://wa.me/917671014068" target="_blank" rel="noopener noreferrer" className="contact-number">
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="cta-content">
          {isAuthenticated ? (
            <>
              <h2>Welcome back, {user?.name}!</h2>
              <p>Ready to order some fresh produce?</p>
              <Link to="/products" className="btn btn-primary btn-large">
                Start Shopping
              </Link>
            </>
          ) : (
            <>
              <h2>Ready to Get Started?</h2>
                  <p>Join our community of farmers and fresh food lovers today!</p>
                  <div className="cta-buttons">
                    <Link to="/register" className="btn btn-primary btn-large">
                      Sign Up as Consumer
                    </Link>
                    <Link to="/register" className="btn btn-outline btn-large">
                      Register as Farmer
                    </Link>
                  </div>
                </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
