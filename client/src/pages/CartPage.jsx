import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import CartItem from '../components/CartItem';

export default function CartPage() {
  const { cartItems, isLoading, error } = useContext(CartContext);

  const containerStyle = {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '0 2rem'
  };

  const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: '800',
    marginBottom: '2rem',
    color: '#2c3e50',
    borderBottom: '2px solid #eee',
    paddingBottom: '1rem'
  };

  const emptyStyle = {
    textAlign: 'center',
    marginTop: '4rem',
    padding: '3rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px'
  };

  const linkStyle = {
    display: 'inline-block',
    marginTop: '1.5rem',
    padding: '1rem 2rem',
    backgroundColor: '#3498db',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '4px',
    fontWeight: 'bold',
    transition: 'background-color 0.2s'
  };

  const totalContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '2rem',
    paddingTop: '2rem',
    borderTop: '2px solid #eee'
  };

  const totalLabelStyle = {
    fontSize: '1.5rem',
    color: '#7f8c8d'
  };

  const totalValueStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#2c3e50'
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

  if (isLoading) return <div style={loadingStyle}>Loading...</div>;
  if (error) return <div style={errorStyle}>Something went wrong. Please try again.</div>;

  if (!cartItems || cartItems.length === 0) {
    return (
      <div style={containerStyle}>
        <h1 style={titleStyle}>Shopping Cart</h1>
        <div style={emptyStyle}>
          <h2>Your cart is currently empty.</h2>
          <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Looks like you haven't added any items yet.</p>
          <Link 
            to="/" 
            style={linkStyle}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#2980b9'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#3498db'}
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Shopping Cart</h1>
      
      <div>
        {cartItems.map((item) => (
          <CartItem key={item.productId} item={item} />
        ))}
      </div>
      
      <div style={totalContainerStyle}>
        <span style={totalLabelStyle}>Subtotal:</span>
        <span style={totalValueStyle}>${totalPrice.toFixed(2)}</span>
      </div>
    </div>
  );
}
