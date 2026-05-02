import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import { CartContext } from '../context/CartContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        console.error('Failed to fetch product', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({ 
      productId: product.id, 
      title: product.title, 
      price: product.price, 
      image: product.image, 
      quantity: 1 
    });
    
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const pageContainerStyle = {
    maxWidth: '1200px',
    margin: '2rem auto',
    padding: '0 2rem'
  };

  const backButtonStyle = {
    marginBottom: '2rem',
    background: 'none',
    border: 'none',
    color: '#3498db',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1rem',
    padding: 0
  };

  const contentStyle = {
    display: 'flex',
    gap: '4rem',
    flexWrap: 'wrap',
    alignItems: 'flex-start'
  };

  const imageContainerStyle = {
    flex: '1 1 400px',
    backgroundColor: '#fff',
    padding: '3rem',
    borderRadius: '12px',
    border: '1px solid #eaeaea',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const imageStyle = {
    maxWidth: '100%',
    maxHeight: '500px',
    objectFit: 'contain'
  };

  const detailsStyle = {
    flex: '1 1 500px',
    display: 'flex',
    flexDirection: 'column'
  };

  const categoryStyle = {
    textTransform: 'uppercase',
    color: '#95a5a6',
    letterSpacing: '1.5px',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    marginBottom: '1rem'
  };

  const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#2c3e50',
    lineHeight: '1.2',
    margin: '0 0 1rem 0'
  };

  const priceStyle = {
    fontSize: '2.5rem',
    color: '#e74c3c',
    fontWeight: 'bold',
    margin: '0 0 1.5rem 0'
  };

  const descriptionStyle = {
    fontSize: '1.1rem',
    color: '#7f8c8d',
    lineHeight: '1.8',
    marginBottom: '2.5rem'
  };

  const actionContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem'
  };

  const buttonStyle = {
    backgroundColor: '#27ae60',
    color: '#fff',
    border: 'none',
    padding: '1.2rem 2.5rem',
    fontSize: '1.1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.2s',
    minWidth: '200px',
    boxShadow: '0 4px 6px rgba(39, 174, 96, 0.2)'
  };

  const addedTextStyle = {
    color: '#27ae60',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    opacity: added ? 1 : 0,
    transition: 'opacity 0.3s ease'
  };

  const loadingStyle = {
    textAlign: 'center',
    fontSize: '1.5rem',
    marginTop: '4rem',
    color: '#666'
  };

  const errorStyle = {
    textAlign: 'center',
    fontSize: '1.5rem',
    marginTop: '4rem',
    color: '#e74c3c'
  };

  if (loading) return <div style={loadingStyle}>Loading...</div>;
  if (error) return <div style={errorStyle}>Something went wrong. Please try again.</div>;
  if (!product) return <div style={loadingStyle}>Product not found</div>;

  return (
    <div style={pageContainerStyle}>
      <button style={backButtonStyle} onClick={() => navigate(-1)}>
        &larr; Back to Products
      </button>
      <div style={contentStyle}>
        <div style={imageContainerStyle}>
          <img src={product.image} alt={product.title} style={imageStyle} />
        </div>
        <div style={detailsStyle}>
          <div style={categoryStyle}>{product.category}</div>
          <h1 style={titleStyle}>{product.title}</h1>
          <div style={priceStyle}>${Number(product.price).toFixed(2)}</div>
          <p style={descriptionStyle}>{product.description}</p>
          
          <div style={actionContainerStyle}>
            <button 
              style={buttonStyle} 
              onClick={handleAddToCart}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#2ecc71'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#27ae60'}
            >
              Add to Cart
            </button>
            <span style={addedTextStyle}>&check; Added!</span>
          </div>
        </div>
      </div>
    </div>
  );
}
