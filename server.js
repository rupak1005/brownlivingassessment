const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Hardcoded products data
const products = [
  { id: 1, name: "Laptop", price: 999.99 },
  { id: 2, name: "Smartphone", price: 599.99 },
  { id: 3, name: "Headphones", price: 199.99 },
  { id: 4, name: "Tablet", price: 399.99 },
  { id: 5, name: "Smartwatch", price: 299.99 }
];

// GET /products - Returns list of all products
app.get('/products', (req, res) => {
  try {
    res.json({
      success: true,
      data: products,
      count: products.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch products'
    });
  }
});

// POST /cart - Accepts product ID and quantity, returns total price
app.post('/cart', (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // Validation
    if (!productId || !quantity) {
      return res.status(400).json({
        success: false,
        error: 'Product ID and quantity are required'
      });
    }

    if (quantity <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Quantity must be greater than 0'
      });
    }

    // Find the product
    const product = products.find(p => p.id === parseInt(productId));
    
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Calculate total price
    const totalPrice = product.price * quantity;

    res.json({
      success: true,
      data: {
        productId: product.id,
        productName: product.name,
        unitPrice: product.price,
        quantity: quantity,
        totalPrice: totalPrice
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to process cart request'
    });
  }
});

// Basic error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!'
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Products API: http://localhost:${PORT}/products`);
  console.log(`Cart API: http://localhost:${PORT}/cart`);
});
