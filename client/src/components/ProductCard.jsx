import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { id, title, price, image, category } = product;
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/product/${id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevents the card click event from firing
    addToCart({ productId: id, title, price, image, quantity: 1 });
  };

  const cardStyle = {
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '1.2rem',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
    backgroundColor: '#fff',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    height: '100%',
    boxSizing: 'border-box'
  };

  const imageContainerStyle = {
    height: '200px',
    marginBottom: '1rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const imageStyle = {
    maxHeight: '100%',
    maxWidth: '100%',
    objectFit: 'contain'
  };

  const titleStyle = {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    lineHeight: '1.4',
    height: '2.8em', // Limits exact height to 2 lines
    color: '#333'
  };

  const categoryStyle = {
    fontSize: '0.8rem',
    color: '#888',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
    letterSpacing: '0.5px'
  };

  const priceRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto' // Pushes price/button to the bottom
  };

  const priceStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#2c3e50'
  };

  const buttonStyle = {
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.2s ease'
  };

  return (
    <div 
      style={cardStyle} 
      onClick={handleCardClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={imageContainerStyle}>
        <img src={image} alt={title} style={imageStyle} />
      </div>
      <div style={categoryStyle}>{category}</div>
      <div style={titleStyle} title={title}>{title}</div>
      <div style={priceRowStyle}>
        <span style={priceStyle}>${Number(price).toFixed(2)}</span>
        <button 
          style={buttonStyle} 
          onClick={handleAddToCart}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#2980b9'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#3498db'}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
