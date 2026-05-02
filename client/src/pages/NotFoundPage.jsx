import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  const containerStyle = {
    textAlign: 'center',
    marginTop: '6rem',
    padding: '2rem'
  };

  const titleStyle = {
    fontSize: '3rem',
    color: '#2c3e50',
    marginBottom: '1rem'
  };

  const textStyle = {
    fontSize: '1.2rem',
    color: '#7f8c8d',
    marginBottom: '2rem'
  };

  const linkStyle = {
    display: 'inline-block',
    padding: '1rem 2rem',
    backgroundColor: '#3498db',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '4px',
    fontWeight: 'bold',
    transition: 'background-color 0.2s'
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>404 &mdash; Page not found</h1>
      <p style={textStyle}>Oops! The page you are looking for does not exist.</p>
      <Link 
        to="/" 
        style={linkStyle}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#2980b9'}
        onMouseLeave={(e) => e.target.style.backgroundColor = '#3498db'}
      >
        Go Back Home
      </Link>
    </div>
  );
}
