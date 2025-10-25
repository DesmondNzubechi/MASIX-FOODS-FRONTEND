# Mock API Server Setup

This guide will help you set up a mock API server to test the frontend without needing a full backend implementation.

## Quick Setup

### Option 1: Using the Mock Server (Recommended for Testing)

1. **Install dependencies for the mock server:**
   ```bash
   # Copy the package.json for the mock server
   cp mock-server-package.json package-mock.json
   
   # Install dependencies
   npm install express cors
   npm install -D nodemon
   ```

2. **Start the mock server:**
   ```bash
   node mock-server.js
   ```

3. **In a new terminal, start your Next.js frontend:**
   ```bash
   npm run dev
   ```

### Option 2: Using a Different Port

If you want to use a different port for the mock server, update the `BASE_URL` in all API files:

1. **Update the BASE_URL in all API files:**
   ```bash
   # Find all files with BASE_URL
   grep -r "BASE_URL.*localhost" lib/api/
   
   # Update to use port 3001 (or any available port)
   sed -i 's/localhost:5000/localhost:3001/g' lib/api/*.ts
   ```

2. **Update the mock server port:**
   ```javascript
   // In mock-server.js, change:
   const PORT = 3001; // Instead of 5000
   ```

## What the Mock Server Provides

The mock server provides all the endpoints that your frontend expects:

### Authentication Endpoints
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/auth/fetchMe` - Get current user
- `PATCH /api/v1/auth/updateMe` - Update user profile
- `POST /api/v1/auth/logout` - User logout

### Menu Endpoints
- `GET /api/v1/menu` - Get all menu items
- `GET /api/v1/menu/featured` - Get featured menu items
- `GET /api/v1/menu/published` - Get published menu items
- `GET /api/v1/menu/:id` - Get specific menu item

### Order Endpoints
- `POST /api/v1/orders` - Create new order
- `GET /api/v1/orders` - Get all orders (admin)
- `GET /api/v1/orders/my-orders` - Get user orders
- `GET /api/v1/orders/:id` - Get specific order
- `PATCH /api/v1/orders/:id/status` - Update order status

### Contact Endpoints
- `POST /api/v1/contact` - Submit contact form

### Review Endpoints
- `POST /api/v1/reviews` - Create review
- `GET /api/v1/reviews/menu-item/:menuItemId` - Get reviews for menu item
- `GET /api/v1/reviews/pending` - Get pending reviews (admin)
- `GET /api/v1/reviews/all` - Get all reviews with filters (admin)
- `PATCH /api/v1/reviews/:id/status` - Update review status
- `DELETE /api/v1/reviews/:id` - Delete review

### Admin Endpoints
- `GET /api/v1/admin/stats` - Get admin statistics

## Testing the Setup

1. **Start the mock server:**
   ```bash
   node mock-server.js
   ```
   You should see:
   ```
   🚀 Mock API server running on http://localhost:5000
   📋 Available endpoints:
      - POST /api/v1/auth/register
      - POST /api/v1/auth/login
      - GET  /api/v1/auth/fetchMe
      - GET  /api/v1/menu
      - POST /api/v1/orders
      - POST /api/v1/contact
      - POST /api/v1/reviews
      - And many more...
   ```

2. **Start the frontend:**
   ```bash
   npm run dev
   ```

3. **Test the application:**
   - Visit `http://localhost:3000`
   - Try logging in (any email/password will work)
   - Browse the menu
   - Try placing an order
   - Submit a contact form
   - Write a review

## Troubleshooting

### Port Already in Use
If port 5000 is already in use:
1. Change the PORT in `mock-server.js` to an available port
2. Update the BASE_URL in all API files to match

### CORS Issues
The mock server is configured to allow requests from `http://localhost:3000`. If you're using a different port for the frontend, update the CORS configuration in `mock-server.js`.

### Data Persistence
The mock server stores data in memory, so data will be lost when you restart the server. This is fine for development and testing.

## Next Steps

Once you have the mock server running and the frontend working:

1. **Test all features** to ensure they work as expected
2. **Implement the real backend** using the API specifications
3. **Replace the mock server** with your actual backend
4. **Update the BASE_URL** to point to your production backend

## Production Setup

For production, you'll need to:

1. **Set up environment variables** for the API URL
2. **Implement proper authentication** with JWT tokens
3. **Add database integration** for data persistence
4. **Implement proper error handling** and validation
5. **Add rate limiting** and security measures
