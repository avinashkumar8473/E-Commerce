import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function CartItem({ item }) {
  const { productId, title, price, image, quantity } = item;
  const { removeFromCart } = useContext(CartContext);

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '1.5rem',
    border: '1px solid #eaeaea',
    borderRadius: '8px',
    marginBottom: '1.5rem',
    backgroundColor: '#fff',
    gap: '2rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
  };

  const imageContainerStyle = {
    width: '100px',
    height: '100px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    backgroundColor: '#fff',
    padding: '0.5rem',
    borderRadius: '4px'
  };

  const imageStyle = {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain'
  };

  const detailsStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  };

  const titleStyle = {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    margin: 0,
    lineHeight: '1.3'
  };

  const priceRowStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    fontSize: '0.95rem',
    color: '#7f8c8d'
  };

  const lineTotalStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    minWidth: '100px',
    textAlign: 'right'
  };

  const buttonStyle = {
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    padding: '0.6rem 1.2rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.2s',
    flexShrink: 0
  };

  return (
    <div style={containerStyle}>
      <div style={imageContainerStyle}>
        <img src={image} alt={title} style={imageStyle} />
      </div>
      
      <div style={detailsStyle}>
        <h3 style={titleStyle}>{title}</h3>
        <div style={priceRowStyle}>
          <span>${Number(price).toFixed(2)} each</span>
          <span style={{ fontWeight: 'bold', color: '#333' }}>Qty: {quantity}</span>
        </div>
      </div>
      
      <div style={lineTotalStyle}>
        ${(price * quantity).toFixed(2)}
      </div>
      
      <button 
        style={buttonStyle} 
        onClick={() => removeFromCart(productId)}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#c0392b'}
        onMouseLeave={(e) => e.target.style.backgroundColor = '#e74c3c'}
      >
        Remove
      </button>
    </div>
  );
}
