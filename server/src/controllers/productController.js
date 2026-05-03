const axios = require('axios');

const storeApi = axios.create({
  baseURL: process.env.PRODUCTS_API_BASE_URL || 'https://fakestoreapi.com',
  timeout: 10000,
});

const setProductCacheHeaders = (res) => {
  res.set({
    'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
    'CDN-Cache-Control': 'public, max-age=600, stale-while-revalidate=3600',
    'Vercel-CDN-Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
  });
};

const getAllProducts = async (req, res, next) => {
  try {
    const { data } = await storeApi.get('/products');
    setProductCacheHeaders(res);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const { data } = await storeApi.get(`/products/${req.params.id}`);
    setProductCacheHeaders(res);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

const getCategories = async (req, res, next) => {
  try {
    const { data } = await storeApi.get('/products/categories');
    setProductCacheHeaders(res);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllProducts, getProductById, getCategories };
