import React, { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is a liquidation pallet?",
      answer: "A liquidation pallet is a collection of merchandise that retailers need to clear out. This can include customer returns, overstock items, shelf-pulls, or closeout products. These items are sold in bulk at significantly discounted prices."
    },
    {
      question: "What condition are the items in?",
      answer: "Item conditions vary but generally fall into these categories: New in Box, New Open Box, Refurbished, Like New, or Used. Each pallet listing includes condition details. We thoroughly inspect and grade all merchandise to provide accurate condition reports."
    },
    {
      question: "How much can I expect to make from a liquidation pallet?",
      answer: "Profit margins vary based on the pallet type, your sales channels, and market demand. Many of our customers report 30-60% ROI after accounting for all costs. Electronics and brand-name items typically yield higher returns."
    },
    {
      question: "Do you ship to my location?",
      answer: "We ship throughout the United States via freight carriers. Shipping costs are calculated based on your location and the size/weight of the pallet. Contact us for international shipping options."
    },
    {
      question: "What is your return policy?",
      answer: "Due to the nature of liquidation merchandise, all sales are final. We provide detailed manifests and condition reports to ensure you know exactly what you're purchasing. If there's a significant discrepancy between what was advertised and what you received, please contact us within 48 hours of delivery."
    },
    {
      question: "Can I choose specific items for my pallet?",
      answer: "Our pallets are pre-assembled based on category and condition. We don't offer custom pallet building for individual orders. However, we do offer wholesale options for businesses interested in larger volumes with more customization."
    },
    {
      question: "How often do you get new inventory?",
      answer: "We receive new inventory weekly. Follow us on social media or subscribe to our newsletter to get updates on new pallets and special deals."
    },
    {
      question: "Do I need a business license to purchase?",
      answer: "No, you don't need a business license to purchase from us. We welcome both businesses and individual resellers. However, some wholesale programs may require proof of business for eligibility."
    }
  ];

  return (
    <main className="faq">
      <div className="container">
        <h1>Frequently Asked Questions</h1>
        <p className="page-description">Find answers to common questions about our liquidation pallets and processes.</p>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <button 
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
                <span className="faq-icon">{activeIndex === index ? '−' : '+'}</span>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="faq-cta">
          <h2>Still have questions?</h2>
          <p>Our team is here to help you with any additional questions you might have.</p>
          <a href="/contact" className="btn">Contact Us</a>
        </div>
      </div>
    </main>
  );
};

export default FAQ;