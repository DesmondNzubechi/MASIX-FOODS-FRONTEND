# Order API Usage Guide

This guide demonstrates how to use the order API endpoints in the Masix Foods frontend application.

## API Endpoints Overview

The order API provides the following endpoints:

- `POST /api/v1/orders` - Create a new order
- `GET /api/v1/orders` - Get all orders (admin only)
- `GET /api/v1/orders/my-orders` - Get user's orders
- `GET /api/v1/orders/{id}` - Get single order
- `PATCH /api/v1/orders/{id}/cancel` - Cancel an order
- `PATCH /api/v1/orders/{id}/status` - Update order status (admin only)

## Implementation Files

### 1. Types (`lib/types/order.ts`)
Contains all TypeScript interfaces for order-related data structures.

### 2. API Functions (`lib/api/order.ts`)
Contains all API functions for interacting with the order endpoints.

### 3. Updated Pages
- `app/dashboard/orders/page.tsx` - User orders page with real API integration
- `app/admin/orders/page.tsx` - Admin orders management page
- `app/checkout/page.tsx` - Checkout page with order creation

## Usage Examples

### Creating an Order

```typescript
import { orderApi } from '@/lib/api/order'
import { CreateOrderRequest } from '@/lib/types/order'

const createOrder = async () => {
  const orderData: CreateOrderRequest = {
    items: [
      {
        menuItem: "64a1b2c3d4e5f6789012345", // Menu item ID
        quantity: 2,
        price: 1500,
        name: "Jollof Rice",
        specialInstructions: "Extra spicy"
      }
    ],
    deliveryAddress: {
      street: "123 Main Street",
      city: "Lagos",
      state: "Lagos State",
      country: "Nigeria",
      zipCode: "100001",
      phoneNumber: "+2348012345678",
      deliveryInstructions: "Ring doorbell twice"
    },
    orderType: "delivery",
    paymentMethod: "paystack", // Transfer, Card, USD payments
    deliveryFee: 0, // No delivery fee
    customerInfo: { // Required for unauthenticated users
      fullName: "John Doe",
      email: "john@example.com",
      phoneNumber: "+2348012345678"
    }
  }

  try {
    const response = await orderApi.createOrder(orderData)
    console.log('Order created:', response.data?.order)
    
    // If using Paystack, redirect to payment
    if (response.data?.payment?.authorizationUrl) {
      window.location.href = response.data.payment.authorizationUrl
    }
  } catch (error) {
    console.error('Failed to create order:', error)
  }
}
```

### Order Response Structure

The API returns orders with the following structure:

```typescript
{
  "status": "success",
  "results": 1,
  "data": {
    "orders": [
      {
        "_id": "68fc2f7c52411d485cc79e00",
        "user": {
          "_id": "68f39f616330e5897d2b2a39",
          "fullName": "Desmond Nzubechukwu",
          "email": "nzubestdesmond@gmail.com",
          "phoneNumber": "07084183611",
          "role": "admin",
          "profileImage": null,
          "emailVerified": true,
          "isEmailVerified": true,
          "deliveryAddresses": [],
          "createdAt": "2025-10-18T14:08:33.446Z",
          "updatedAt": "2025-10-18T14:10:24.887Z",
          "__v": 0
        },
        "items": [
          {
            "_id": "68fc2f7c52411d485cc79e01",
            "menuItem": {
              "_id": "68f58d8981a952803ec6b666",
              "name": "Forex High-Yield Portfolio",
              "description": "jhe eh dje fhu",
              "price": 3000,
              "category": "Soup",
              "images": [
                "https://res.cloudinary.com/dtkw637ze/image/upload/v1760923016/menu/menu_1760923014796_9rgmha.jpg"
              ],
              "availability": true,
              "ratings": 0,
              "numReviews": 0,
              "featured": true,
              "discount": 0,
              "published": true,
              "reviews": [],
              "createdAt": "2025-10-20T01:16:57.485Z",
              "updatedAt": "2025-10-20T01:17:27.733Z",
              "__v": 0
            },
            "quantity": 1,
            "price": 3000,
            "name": "Forex High-Yield Portfolio"
          }
        ],
        "totalAmount": 3500,
        "orderType": "delivery",
        "status": "confirmed",
        "paymentStatus": "pending",
        "paymentMethod": "paystack",
        "deliveryFee": 0,
        "paymentReference": "53gq2u0t6q",
        "deliveryAddress": {
          "street": "Gmelina Close, GRA, Enugu.",
          "city": "Enugu",
          "state": "Maine",
          "country": "Nigeria",
          "zipCode": "40026",
          "phoneNumber": "07084183611",
          "deliveryInstructions": "I love the food"
        },
        "createdAt": "2025-10-25T02:01:32.967Z",
        "updatedAt": "2025-10-25T02:08:58.734Z",
        "__v": 0
      }
    ]
  }
}
```

### Getting User Orders

```typescript
import { orderApi } from '@/lib/api/order'

const fetchUserOrders = async () => {
  try {
    const response = await orderApi.getMyOrders()
    const orders = response.data?.orders || []
    console.log('User orders:', orders)
  } catch (error) {
    console.error('Failed to fetch orders:', error)
  }
}
```

### Getting All Orders (Admin)

```typescript
import { orderApi } from '@/lib/api/order'

const fetchAllOrders = async () => {
  try {
    const response = await orderApi.getAllOrders()
    const orders = response.data?.orders || []
    console.log('All orders:', orders)
  } catch (error) {
    console.error('Failed to fetch orders:', error)
  }
}
```

### Getting Single Order

```typescript
import { orderApi } from '@/lib/api/order'

const fetchOrder = async (orderId: string) => {
  try {
    const response = await orderApi.getOrderById(orderId)
    const order = response.data?.order
    console.log('Order details:', order)
  } catch (error) {
    console.error('Failed to fetch order:', error)
  }
}
```

### Canceling an Order

```typescript
import { orderApi } from '@/lib/api/order'

const cancelOrder = async (orderId: string) => {
  try {
    const response = await orderApi.cancelOrder(orderId)
    console.log('Order cancelled:', response.data?.order)
  } catch (error) {
    console.error('Failed to cancel order:', error)
  }
}
```

### Updating Order Status (Admin)

```typescript
import { orderApi } from '@/lib/api/order'

const updateOrderStatus = async (orderId: string, newStatus: string) => {
  try {
    const response = await orderApi.updateOrderStatus(orderId, { status: newStatus })
    console.log('Order status updated:', response.data?.order)
  } catch (error) {
    console.error('Failed to update order status:', error)
  }
}
```

## Order Status Flow

The order status follows this flow:

1. **pending** - Order just created
2. **confirmed** - Order confirmed by admin
3. **preparing** - Order being prepared
4. **ready** - Order ready for pickup/delivery
5. **delivered** - Order delivered (for delivery orders)
6. **picked_up** - Order picked up (for pickup orders)
7. **cancelled** - Order cancelled

## Payment Methods

- **paystack** - Online payment via Paystack (Transfer, Card, USD payments)

## Authentication

- Most endpoints require authentication via JWT cookies
- The create order endpoint supports both authenticated and unauthenticated users
- For unauthenticated users, `customerInfo` is required in the order data

## Error Handling

All API functions include proper error handling and will throw errors that can be caught and handled appropriately:

```typescript
try {
  const response = await orderApi.createOrder(orderData)
  // Handle success
} catch (error) {
  // Handle error
  console.error('Order creation failed:', error.message)
}
```

## Integration with UI Components

The order API is integrated into the following UI components:

1. **Checkout Page** - Creates orders when users complete checkout
2. **User Orders Page** - Displays user's order history with real-time data and menu item images
3. **Admin Orders Page** - Allows admins to view and manage all orders with visual item previews

### Visual Features

- **Menu Item Images**: All order displays now show the actual menu item images from the API response
- **Image Previews**: Small thumbnail images are displayed in order lists for quick visual identification
- **Detailed Item Views**: Expanded order details show larger images with item information
- **Responsive Design**: Images are properly sized and responsive across different screen sizes

All components include loading states, error handling, and user feedback via toast notifications.
