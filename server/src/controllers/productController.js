const axios = require('axios');

const BASE_URL = 'https://fakestoreapi.com';

const getAllProducts = async (req, res, next) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/products`);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/products/${req.params.id}`);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

const getCategories = async (req, res, next) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/products/categories`);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllProducts, getProductById, getCategories };
