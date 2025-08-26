import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // Simulate API call
    const fetchProduct = async () => {
      try {
        // In a real application, this would be an API call with the id
        const mockProducts = [
          {
            id: 1,
            name: "Electronics Pallet",
            price: 1200,
            category: "electronics",
            image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80",
            description: "Mixed electronics including small appliances, accessories, and gadgets.",
            longDescription: "This electronics pallet contains a variety of consumer electronics items. Products may include small kitchen appliances, audio accessories, phone cases, cables, and other electronic gadgets. Items are customer returns or overstock from major retailers. Condition varies from new open box to lightly used.",
            contents: ["Small kitchen appliances", "Audio accessories", "Phone cases", "Cables and chargers", "Various electronic gadgets"],
            dimensions: "48″ L x 40″ W x 48″ H",
            weight: "Approx. 800-1000 lbs",
            condition: "Mixed - New open box to lightly used"
          },
          // Other product details would be here
        ];
        
        const foundProduct = mockProducts.find(p => p.id === parseInt(id));
        setProduct(foundProduct);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleQuantityChange = (e) => {
    setQuantity(parseInt(e.target.value));
  };

  const handleAddToCart = () => {
    alert(`Added ${quantity} of ${product.name} to cart!`);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!product) {
    return (
      <main className="product-details">
        <div className="container">
          <div className="not-found">
            <h2>Product not found</h2>
            <p>The product you're looking for doesn't exist.</p>
            <Link to="/products" className="btn">Back to Products</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="product-details">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Home</Link> &gt; <Link to="/products">Products</Link> &gt; <span>{product.name}</span>
        </nav>
        
        <div className="product-detail-content">
          <div className="product-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-info">
            <h1>{product.name}</h1>
            <p className="price">${product.price}</p>
            <p className="description">{product.description}</p>
            
            <div className="product-meta">
              <div className="meta-item">
                <strong>Category:</strong> {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </div>
              <div className="meta-item">
                <strong>Condition:</strong> {product.condition}
              </div>
              <div className="meta-item">
                <strong>Dimensions:</strong> {product.dimensions}
              </div>
              <div className="meta-item">
                <strong>Weight:</strong> {product.weight}
              </div>
            </div>
            
            <div className="purchase-controls">
              <div className="quantity-selector">
                <label htmlFor="quantity">Quantity:</label>
                <select id="quantity" value={quantity} onChange={handleQuantityChange}>
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
              
              <button className="btn add-to-cart" onClick={handleAddToCart}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
        
        <div className="product-details-tabs">
          <div className="tab">
            <input type="radio" id="tab-1" name="tabs" defaultChecked />
            <label htmlFor="tab-1">Description</label>
            <div className="tab-content">
              <p>{product.longDescription}</p>
            </div>
          </div>
          
          <div className="tab">
            <input type="radio" id="tab-2" name="tabs" />
            <label htmlFor="tab-2">Contents</label>
            <div className="tab-content">
              <ul>
                {product.contents.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="tab">
            <input type="radio" id="tab-3" name="tabs" />
            <label htmlFor="tab-3">Shipping</label>
            <div className="tab-content">
              <p>We ship nationwide via freight carriers. Shipping costs are calculated at checkout based on your location and the size/weight of the pallet. Most orders ship within 2-3 business days.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;