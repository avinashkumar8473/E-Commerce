let cart = [];

const getCart = (req, res) => {
  res.json(cart);
};

const addToCart = (req, res) => {
  const { productId, title, price, image, quantity = 1 } = req.body;

  const existing = cart.find((item) => item.productId === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId, title, price, image, quantity });
  }

  res.status(200).json(cart);
};

const removeFromCart = (req, res) => {
  const { productId } = req.params;
  cart = cart.filter((item) => String(item.productId) !== String(productId));
  res.json(cart);
};

const clearCart = (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared', cart });
};

module.exports = { getCart, addToCart, removeFromCart, clearCart };
