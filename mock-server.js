const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mock data
const mockUsers = [
  {
    _id: 'user1',
    fullName: 'John Doe',
    email: 'john@example.com',
    phoneNumber: '+234 123 456 7890',
    isVerified: true,
    role: 'user',
    deliveryAddresses: []
  }
];

const mockMenuItems = [
  {
    _id: 'menu1',
    name: 'Jollof Rice',
    description: 'Delicious Nigerian jollof rice with chicken',
    price: 1500,
    category: 'main',
    availability: true,
    featured: true,
    ratings: 4.5,
    numReviews: 25,
    images: ['/jollof-rice-in-package.jpg'],
    reviews: []
  },
  {
    _id: 'menu2',
    name: 'Fried Rice',
    description: 'Tasty fried rice with mixed vegetables',
    price: 1200,
    category: 'main',
    availability: true,
    featured: false,
    ratings: 4.2,
    numReviews: 18,
    images: ['/fried-rice-in-package.jpg'],
    reviews: []
  }
];

const mockOrders = [];
const mockReviews = [];
const mockContacts = [];

// Auth endpoints
app.post('/api/v1/auth/register', (req, res) => {
  res.json({
    status: 'success',
    message: 'Registration successful. Please check your email for verification.',
    data: { user: mockUsers[0] }
  });
});

app.post('/api/v1/auth/login', (req, res) => {
  res.json({
    status: 'success',
    message: 'Login successful',
    data: { user: mockUsers[0] }
  });
});

app.get('/api/v1/auth/fetchMe', (req, res) => {
  res.json({
    status: 'success',
    data: { user: mockUsers[0] }
  });
});

app.patch('/api/v1/auth/updateMe', (req, res) => {
  res.json({
    status: 'success',
    message: 'Profile updated successfully',
    data: { user: { ...mockUsers[0], ...req.body } }
  });
});

app.post('/api/v1/auth/logout', (req, res) => {
  res.json({
    status: 'success',
    message: 'Logged out successfully'
  });
});

// Menu endpoints
app.get('/api/v1/menu', (req, res) => {
  res.json({
    status: 'success',
    results: mockMenuItems.length,
    data: { menuItems: mockMenuItems }
  });
});

app.get('/api/v1/menu/featured', (req, res) => {
  const featured = mockMenuItems.filter(item => item.featured);
  res.json({
    status: 'success',
    results: featured.length,
    data: { menuItems: featured }
  });
});

app.get('/api/v1/menu/published', (req, res) => {
  res.json({
    status: 'success',
    results: mockMenuItems.length,
    data: { menuItems: mockMenuItems }
  });
});

app.get('/api/v1/menu/:id', (req, res) => {
  const item = mockMenuItems.find(item => item._id === req.params.id);
  if (!item) {
    return res.status(404).json({
      status: 'error',
      message: 'Menu item not found'
    });
  }
  res.json({
    status: 'success',
    data: { data: item }
  });
});

// Order endpoints
app.post('/api/v1/orders', (req, res) => {
  const order = {
    _id: 'order' + Date.now(),
    ...req.body,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  mockOrders.push(order);
  
  res.json({
    status: 'success',
    message: 'Order created successfully',
    data: { order }
  });
});

app.get('/api/v1/orders', (req, res) => {
  res.json({
    status: 'success',
    results: mockOrders.length,
    data: { orders: mockOrders }
  });
});

app.get('/api/v1/orders/my-orders', (req, res) => {
  res.json({
    status: 'success',
    results: mockOrders.length,
    data: { orders: mockOrders }
  });
});

app.get('/api/v1/orders/:id', (req, res) => {
  const order = mockOrders.find(o => o._id === req.params.id);
  if (!order) {
    return res.status(404).json({
      status: 'error',
      message: 'Order not found'
    });
  }
  res.json({
    status: 'success',
    data: { order }
  });
});

app.patch('/api/v1/orders/:id/status', (req, res) => {
  const order = mockOrders.find(o => o._id === req.params.id);
  if (!order) {
    return res.status(404).json({
      status: 'error',
      message: 'Order not found'
    });
  }
  order.status = req.body.status;
  order.updatedAt = new Date().toISOString();
  
  res.json({
    status: 'success',
    message: 'Order status updated successfully',
    data: { order }
  });
});

// Contact endpoints
app.post('/api/v1/contact', (req, res) => {
  const contact = {
    _id: 'contact' + Date.now(),
    ...req.body,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  mockContacts.push(contact);
  
  res.json({
    status: 'success',
    message: 'Contact form submitted successfully',
    data: { contact }
  });
});

// Review endpoints
app.post('/api/v1/reviews', (req, res) => {
  const review = {
    _id: 'review' + Date.now(),
    ...req.body,
    user: mockUsers[0]._id,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  mockReviews.push(review);
  
  res.json({
    status: 'success',
    message: 'Review submitted successfully',
    data: { review }
  });
});

app.get('/api/v1/reviews/menu-item/:menuItemId', (req, res) => {
  const reviews = mockReviews.filter(r => r.menuItem === req.params.menuItemId);
  res.json({
    status: 'success',
    results: reviews.length,
    data: { reviews }
  });
});

app.get('/api/v1/reviews/pending', (req, res) => {
  const pendingReviews = mockReviews.filter(r => r.status === 'pending');
  res.json({
    status: 'success',
    results: pendingReviews.length,
    data: { reviews: pendingReviews }
  });
});

app.get('/api/v1/reviews/all', (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  let filteredReviews = [...mockReviews];
  
  if (status) {
    filteredReviews = filteredReviews.filter(r => r.status === status);
  }
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedReviews = filteredReviews.slice(startIndex, endIndex);
  
  res.json({
    status: 'success',
    results: paginatedReviews.length,
    total: filteredReviews.length,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(filteredReviews.length / limit),
      totalItems: filteredReviews.length,
      itemsPerPage: parseInt(limit),
      hasNextPage: endIndex < filteredReviews.length,
      hasPrevPage: startIndex > 0
    },
    data: { reviews: paginatedReviews }
  });
});

app.patch('/api/v1/reviews/:id/status', (req, res) => {
  const review = mockReviews.find(r => r._id === req.params.id);
  if (!review) {
    return res.status(404).json({
      status: 'error',
      message: 'Review not found'
    });
  }
  review.status = req.body.status;
  review.updatedAt = new Date().toISOString();
  
  res.json({
    status: 'success',
    message: 'Review status updated successfully',
    data: { review }
  });
});

app.delete('/api/v1/reviews/:id', (req, res) => {
  const index = mockReviews.findIndex(r => r._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Review not found'
    });
  }
  mockReviews.splice(index, 1);
  
  res.json({
    status: 'success',
    message: 'Review deleted successfully'
  });
});

// Newsletter endpoints
app.post('/api/v1/newsletter/subscribe', (req, res) => {
  res.json({
    status: 'success',
    message: 'Successfully subscribed to newsletter'
  });
});

// User delivery addresses endpoints
app.get('/api/v1/user/delivery-addresses', (req, res) => {
  const addresses = mockUsers[0].deliveryAddresses || [];
  res.json({
    status: 'success',
    message: 'Delivery addresses fetched successfully',
    data: { addresses, count: addresses.length }
  });
});

app.post('/api/v1/user/delivery-addresses', (req, res) => {
  const { street, city, state, country, zipCode, phoneNumber, deliveryInstructions, isDefault } = req.body;
  
  const newAddress = {
    _id: 'addr_' + Date.now(),
    street,
    city,
    state,
    country,
    zipCode,
    phoneNumber,
    deliveryInstructions: deliveryInstructions || '',
    isDefault: isDefault || false,
  };
  
  // If this is set as default, unset all other defaults
  if (isDefault) {
    mockUsers[0].deliveryAddresses.forEach(addr => {
      addr.isDefault = false;
    });
  } else {
    // If no address exists, make this default
    if (mockUsers[0].deliveryAddresses.length === 0) {
      newAddress.isDefault = true;
    }
  }
  
  mockUsers[0].deliveryAddresses.push(newAddress);
  
  res.json({
    status: 'success',
    message: 'Delivery address added successfully',
    data: { address: newAddress }
  });
});

app.patch('/api/v1/user/delivery-addresses/:addressId', (req, res) => {
  const { addressId } = req.params;
  const { street, city, state, country, zipCode, phoneNumber, deliveryInstructions, isDefault } = req.body;
  
  const addressIndex = mockUsers[0].deliveryAddresses.findIndex(
    addr => addr._id === addressId
  );
  
  if (addressIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Delivery address not found'
    });
  }
  
  const address = mockUsers[0].deliveryAddresses[addressIndex];
  
  if (street !== undefined) address.street = street;
  if (city !== undefined) address.city = city;
  if (state !== undefined) address.state = state;
  if (country !== undefined) address.country = country;
  if (zipCode !== undefined) address.zipCode = zipCode;
  if (phoneNumber !== undefined) address.phoneNumber = phoneNumber;
  if (deliveryInstructions !== undefined) address.deliveryInstructions = deliveryInstructions;
  
  // Handle default address logic
  if (isDefault !== undefined && isDefault === true) {
    mockUsers[0].deliveryAddresses.forEach((addr, index) => {
      if (index !== addressIndex) {
        addr.isDefault = false;
      }
    });
    address.isDefault = true;
  } else if (isDefault !== undefined && isDefault === false) {
    address.isDefault = false;
  }
  
  res.json({
    status: 'success',
    message: 'Delivery address updated successfully',
    data: { address }
  });
});

app.delete('/api/v1/user/delivery-addresses/:addressId', (req, res) => {
  const { addressId } = req.params;
  
  const addressIndex = mockUsers[0].deliveryAddresses.findIndex(
    addr => addr._id === addressId
  );
  
  if (addressIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Delivery address not found'
    });
  }
  
  const isDefault = mockUsers[0].deliveryAddresses[addressIndex].isDefault;
  
  mockUsers[0].deliveryAddresses.splice(addressIndex, 1);
  
  // If deleted address was default and there are other addresses, set the first one as default
  if (isDefault && mockUsers[0].deliveryAddresses.length > 0) {
    mockUsers[0].deliveryAddresses[0].isDefault = true;
  }
  
  res.json({
    status: 'success',
    message: 'Delivery address deleted successfully'
  });
});

// Admin endpoints
app.get('/api/v1/admin/stats', (req, res) => {
  res.json({
    status: 'success',
    data: {
      totalOrders: mockOrders.length,
      totalRevenue: 50000,
      totalUsers: mockUsers.length,
      totalMenuItems: mockMenuItems.length,
      recentOrders: mockOrders.slice(0, 5)
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Mock API server running on http://localhost:${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   - POST /api/v1/auth/register`);
  console.log(`   - POST /api/v1/auth/login`);
  console.log(`   - GET  /api/v1/auth/fetchMe`);
  console.log(`   - GET  /api/v1/menu`);
  console.log(`   - POST /api/v1/orders`);
  console.log(`   - POST /api/v1/contact`);
  console.log(`   - POST /api/v1/reviews`);
  console.log(`   - GET    /api/v1/user/delivery-addresses`);
  console.log(`   - POST   /api/v1/user/delivery-addresses`);
  console.log(`   - PATCH  /api/v1/user/delivery-addresses/:addressId`);
  console.log(`   - DELETE /api/v1/user/delivery-addresses/:addressId`);
  console.log(`   - And many more...`);
});
