import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useContext(CartContext);

  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#333',
    color: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  const logoStyle = {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  };

  const cartLinkStyle = {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1.1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: '500'
  };

  const badgeStyle = {
    backgroundColor: '#e74c3c',
    color: '#fff',
    borderRadius: '12px',
    padding: '0.1rem 0.5rem',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    minWidth: '20px',
    textAlign: 'center'
  };

  return (
    <nav style={navStyle}>
      <div>
        <Link to="/" style={logoStyle}>ShopReact</Link>
      </div>
      <div>
        <Link to="/cart" style={cartLinkStyle}>
          Cart
          {cartCount > 0 && <span style={badgeStyle}>{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}
