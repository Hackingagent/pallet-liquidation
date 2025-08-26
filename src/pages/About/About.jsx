import React from 'react';
import './About.css';

const About = () => {
  return (
    <main className="about">
      <div className="container">
        <h1>About Pallet Liquidation</h1>
        
        <section className="about-hero">
          <div className="about-content">
            <h2>Your Trusted Source for Liquidation Pallets</h2>
            <p>At Pallet Liquidation, we connect businesses with high-quality liquidation merchandise at unbeatable prices. With over 10 years of experience in the industry, we've built a reputation for reliability and value.</p>
            <p>We work directly with major retailers and distributors to source customer returns, overstock, and shelf-pull merchandise, offering you the opportunity to purchase quality products at a fraction of their retail value.</p>
          </div>
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
              alt="Warehouse interior" 
            />
          </div>
        </section>
        
        <section className="mission-values">
          <h2>Our Mission & Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>Quality</h3>
              <p>We thoroughly inspect all our pallets to ensure you receive merchandise in the best possible condition.</p>
            </div>
            <div className="value-card">
              <h3>Value</h3>
              <p>Our competitive pricing ensures you get the best return on investment for your business.</p>
            </div>
            <div className="value-card">
              <h3>Reliability</h3>
              <p>With consistent inventory and dependable shipping, you can count on us for your business needs.</p>
            </div>
            <div className="value-card">
              <h3>Transparency</h3>
              <p>We provide detailed manifests and honest condition assessments for all our pallets.</p>
            </div>
          </div>
        </section>
        
        <section className="process">
          <h2>Our Process</h2>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Source</h3>
              <p>We acquire merchandise directly from major retailers and distributors.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Sort & Grade</h3>
              <p>Our team carefully sorts and grades each item based on its condition.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Palletize</h3>
              <p>Products are organized into themed pallets for easy purchasing.</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Ship</h3>
              <p>We safely package and ship pallets directly to your business.</p>
            </div>
          </div>
        </section>
        
        <section className="stats">
          <h2>By The Numbers</h2>
          <div className="stats-grid">
            <div className="stat">
              <h3>10,000+</h3>
              <p>Pallets Sold</p>
            </div>
            <div className="stat">
              <h3>98%</h3>
              <p>Customer Satisfaction</p>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <p>Retail Partners</p>
            </div>
            <div className="stat">
              <h3>48h</h3>
              <p>Avg. Shipping Time</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default About;