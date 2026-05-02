import React, { useState, useEffect } from 'react';
import { fetchProducts, fetchCategories } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(),
          fetchCategories()
        ]);
        setProducts(productsData);
        setCategories(['All', ...categoriesData]);
      } catch (err) {
        console.error('Failed to fetch data', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const containerStyle = {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const filterContainerStyle = {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    justifyContent: 'center'
  };

  const buttonStyle = (isActive) => ({
    padding: '0.6rem 1.2rem',
    border: '2px solid #3498db',
    borderRadius: '30px',
    backgroundColor: isActive ? '#3498db' : 'transparent',
    color: isActive ? '#fff' : '#3498db',
    cursor: 'pointer',
    fontWeight: 'bold',
    textTransform: 'capitalize',
    transition: 'all 0.2s ease',
    outline: 'none'
  });

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '2rem'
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

  if (loading) {
    return <div style={loadingStyle}>Loading...</div>;
  }

  if (error) {
    return <div style={errorStyle}>Something went wrong. Please try again.</div>;
  }

  return (
    <div style={containerStyle}>
      <div style={filterContainerStyle}>
        {categories.map(category => (
          <button 
            key={category} 
            style={buttonStyle(selectedCategory === category)}
            onClick={() => setSelectedCategory(prev => prev === category ? 'All' : category)}
          >
            {category}
          </button>
        ))}
      </div>
      
      <div style={gridStyle}>
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
