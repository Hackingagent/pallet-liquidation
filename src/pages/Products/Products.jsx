import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import './Products.css';
import pic1 from '../../assets/images/products/1.jpg'
import pic2 from '../../assets/images/products/2.jpg'
import pic3 from '../../assets/images/products/3.jpg'
import pic5 from '../../assets/images/products/5.jpg'
import pic6 from '../../assets/images/products/6.jpg'
import pic7 from '../../assets/images/products/7.jpg'

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Simulate API call
    const fetchProducts = async () => {
      try {
        // In a real application, this would be an API call
        const mockProducts = [
          {
            id: 1,
            name: "Electronics Pallet",
            price: 1200,
            category: "electronics",
            image: pic6,
            description: "Mixed electronics including small appliances, accessories, and gadgets."
          },
          {
            id: 2,
            name: "Home Goods Pallet",
            price: 800,
            category: "home",
            image: pic5,
            description: "Kitchenware, decor, and various home improvement items."
          },
          {
            id: 3,
            name: "Clothing Pallet",
            price: 600,
            category: "clothing",
            image: pic7,
            description: "Assorted clothing items from various brands and sizes."
          },
          {
            id: 4,
            name: "Tools Pallet",
            price: 950,
            category: "tools",
            image: pic1,
            description: "Hand tools, power tools, and tool accessories from quality brands."
          },
          {
            id: 5,
            name: "Toys Pallet",
            price: 700,
            category: "toys",
            image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
            description: "Assorted toys for various ages including educational and entertainment items."
          },
          {
            id: 6,
            name: "Sports Equipment Pallet",
            price: 1100,
            category: "sports",
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
            description: "Fitness equipment, outdoor sports gear, and athletic accessories."
          }
        ];
        
        setProducts(mockProducts);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(product => product.category === filter);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <main className="products-page">
      <div className="container">
        <h1>Our Pallets</h1>
        <p className="page-description">Browse our selection of quality liquidation pallets</p>
        
        <div className="filter-controls">
          <button 
            className={filter === 'all' ? 'filter-btn active' : 'filter-btn'} 
            onClick={() => setFilter('all')}
          >
            All Pallets
          </button>
          <button 
            className={filter === 'electronics' ? 'filter-btn active' : 'filter-btn'} 
            onClick={() => setFilter('electronics')}
          >
            Electronics
          </button>
          <button 
            className={filter === 'home' ? 'filter-btn active' : 'filter-btn'} 
            onClick={() => setFilter('home')}
          >
            Home Goods
          </button>
          <button 
            className={filter === 'clothing' ? 'filter-btn active' : 'filter-btn'} 
            onClick={() => setFilter('clothing')}
          >
            Clothing
          </button>
          <button 
            className={filter === 'tools' ? 'filter-btn active' : 'filter-btn'} 
            onClick={() => setFilter('tools')}
          >
            Tools
          </button>
          <button 
            className={filter === 'toys' ? 'filter-btn active' : 'filter-btn'} 
            onClick={() => setFilter('toys')}
          >
            Toys
          </button>
          <button 
            className={filter === 'sports' ? 'filter-btn active' : 'filter-btn'} 
            onClick={() => setFilter('sports')}
          >
            Sports
          </button>
        </div>
        
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="no-products">
            <h3>No products found in this category</h3>
            <p>Try selecting a different category or check back later for new inventory.</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Products;