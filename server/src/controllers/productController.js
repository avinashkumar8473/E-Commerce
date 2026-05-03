const axios = require('axios');
const fallbackProducts = require('../data/fallbackProducts');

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

const fallbackCategories = [...new Set(fallbackProducts.map((product) => product.category))];

const setProductSourceHeader = (res, source) => {
  res.set('X-Product-Source', source);
};

const findFallbackProductById = (id) =>
  fallbackProducts.find((product) => String(product.id) === String(id));

const getAllProducts = async (req, res, next) => {
  try {
    const { data } = await storeApi.get('/products');
    setProductCacheHeaders(res);
    setProductSourceHeader(res, 'remote');
    res.json(data);
  } catch (err) {
    setProductCacheHeaders(res);
    setProductSourceHeader(res, 'fallback');
    res.json(fallbackProducts);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const { data } = await storeApi.get(`/products/${req.params.id}`);
    setProductCacheHeaders(res);
    setProductSourceHeader(res, 'remote');
    res.json(data);
  } catch (err) {
    const fallbackProduct = findFallbackProductById(req.params.id);

    if (!fallbackProduct) {
      return next({ status: 404, message: 'Product not found' });
    }

    setProductCacheHeaders(res);
    setProductSourceHeader(res, 'fallback');
    res.json(fallbackProduct);
  }
};

const getCategories = async (req, res, next) => {
  try {
    const { data } = await storeApi.get('/products/categories');
    setProductCacheHeaders(res);
    setProductSourceHeader(res, 'remote');
    res.json(data);
  } catch (err) {
    setProductCacheHeaders(res);
    setProductSourceHeader(res, 'fallback');
    res.json(fallbackCategories);
  }
};

module.exports = { getAllProducts, getProductById, getCategories };
