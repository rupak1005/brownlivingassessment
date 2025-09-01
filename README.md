# Product Service

A simple Node.js/Express service that provides APIs for managing products and shopping cart functionality.

## Features

- **GET /products** - Returns a list of hardcoded products with id, name, and price
- **POST /cart** - Accepts a product ID and quantity, returns the total price

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Service

### Development mode (with auto-restart):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The service will start on port 3000 by default. You can change this by setting the `PORT` environment variable.

## API Endpoints

### GET /products
Returns a list of all available products.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Laptop",
      "price": 999.99
    },
    {
      "id": 2,
      "name": "Smartphone",
      "price": 599.99
    }
  ],
  "count": 5
}
```

### POST /cart
Adds items to cart and calculates total price.

**Request Body:**
```json
{
  "productId": 1,
  "quantity": 2
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "productId": 1,
    "productName": "Laptop",
    "unitPrice": 999.99,
    "quantity": 2,
    "totalPrice": 1999.98
  }
}
```

## Available Products

The service includes these hardcoded products:
- Laptop - $999.99
- Smartphone - $599.99
- Headphones - $199.99
- Tablet - $399.99
- Smartwatch - $299.99

## Error Handling

The service includes comprehensive error handling for:
- Invalid product IDs
- Missing or invalid quantities
- Server errors
- Route not found errors

## Testing the APIs

You can test the APIs using curl, Postman, or any HTTP client:

```bash
# Get all products
curl http://localhost:3000/products

# Add to cart
curl -X POST http://localhost:3000/cart \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": 2}'
```
