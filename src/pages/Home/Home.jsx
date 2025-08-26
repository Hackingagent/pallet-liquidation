import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <main className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="slide-up">Quality Liquidation Pallets</h1>
          <p className="slide-up">Find amazing deals on liquidation merchandise pallets for your business</p>
          <Link to="/products" className="btn slide-up">Browse Pallets</Link>
        </div>
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1515&q=80" 
            alt="Warehouse with pallets" 
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card fade-in">
              <div className="feature-icon">🚚</div>
              <h3>Fast Shipping</h3>
              <p>We ship nationwide with quick turnaround times to get your pallets to you fast.</p>
            </div>
            <div className="feature-card fade-in">
              <div className="feature-icon">💰</div>
              <h3>Best Prices</h3>
              <p>Get competitive pricing on high-quality liquidation pallets for maximum ROI.</p>
            </div>
            <div className="feature-card fade-in">
              <div className="feature-icon">✔️</div>
              <h3>Quality Guarantee</h3>
              <p>All our pallets are thoroughly inspected to ensure quality merchandise.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Pallets Preview */}
      <section className="popular-pallets">
        <div className="container">
          <h2>Featured Pallets</h2>
          <div className="pallets-preview">
            <div className="pallet-preview-card fade-in">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80" 
                alt="Electronics pallet" 
              />
              <h3>Electronics</h3>
              <p>Starting at $1200</p>
              <Link to="/products" className="btn-outline">View Details</Link>
            </div>
            <div className="pallet-preview-card fade-in">
              <img 
                src="https://images.unsplash.com/photo-1556155092-490a1ba16284?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                alt="Home goods pallet" 
              />
              <h3>Home Goods</h3>
              <p>Starting at $800</p>
              <Link to="/products" className="btn-outline">View Details</Link>
            </div>
            <div className="pallet-preview-card fade-in">
              <img 
                src="https://images.unsplash.com/photo-1605733513597-a8f8341084e6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1229&q=80" 
                alt="Clothing pallet" 
              />
              <h3>Clothing</h3>
              <p>Starting at $600</p>
              <Link to="/products" className="btn-outline">View Details</Link>
            </div>
          </div>
          <div className="center-btn">
            <Link to="/products" className="btn">View All Pallets</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Find Great Deals?</h2>
          <p>Join thousands of satisfied customers who've boosted their business with our liquidation pallets.</p>
          <div className="cta-buttons">
            <Link to="/products" className="btn">Shop Now</Link>
            <Link to="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;