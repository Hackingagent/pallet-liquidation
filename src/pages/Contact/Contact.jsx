import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would submit to a backend
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <main className="contact">
      <div className="container">
        <h1>Contact Us</h1>
        <p className="page-description">Have questions about our pallets or process? Get in touch with our team.</p>
        
        <div className="contact-content">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>Our friendly team is here to answer any questions you might have about our liquidation pallets.</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <h3>📍 Address</h3>
                <p>123 Commerce St, Business City, BC 12345</p>
              </div>
              
              <div className="contact-item">
                <h3>📞 Phone</h3>
                <p>+1 (323) 929-2495 </p>
              </div>
              
              <div className="contact-item">
                <h3>✉️ Email</h3>
                <p>Liquidationpallets3@gmail.com</p>
              </div>
              
              <div className="contact-item">
                <h3>🕒 Business Hours</h3>
                <p>Monday - Friday: 9AM - 5PM</p>
                <p>Saturday: 10AM - 2PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="products">Product Questions</option>
                    <option value="shipping">Shipping Information</option>
                    <option value="wholesale">Wholesale Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="btn">Send Message</button>
            </form>
          </div>
        </div>
        
        <div className="map-section">
          <h2>Find Us</h2>
          <div className="map-placeholder">
            <p>Map would be embedded here in a real application</p>
            <div className="mock-map">
              <span>📍</span>
              <p>Interactive Map Location</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Contact;