import {
  CreateOrderRequest,
  CreateOrderResponse,
  GetOrdersResponse,
  Order,
  UpdateOrderStatusRequest,
  ApiResponse,
} from '@/lib/types/order'
import { getApiBaseUrl } from '@/lib/utils'

const BASE_URL = getApiBaseUrl()

// Helper function to handle API responses
const handleApiResponse = async (response: Response) => {
  let data
  try {
    data = await response.json()
  } catch (error) {
    throw new Error('Invalid response from server')
  }
  
  // Check for HTTP errors first
  if (!response.status) {
    const errorMessage = data.error || data.error?.message || 'An error occurred'
    throw new Error(errorMessage)
  }
  
  // Normalize response format - backend uses 'status' instead of 'success'
  if (data.status === 'success') {
    data.success = true
  } else if (data.status === 'error' || data.status === 'fail') {
    data.success = false
    // For failed responses, throw an error
    const errorMessage = data.message || 'An error occurred'
    throw new Error(errorMessage)
  }
  
  return data
}

// Order API functions
export const orderApi = {
  // Create a new order (supports both authenticated and unauthenticated users)
  createOrder: async (orderData: CreateOrderRequest): Promise<ApiResponse<CreateOrderResponse>> => {
    const response = await fetch(`${BASE_URL}/api/v1/orders`, {
      method: 'POST', 
      headers: {  
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication if available
      body: JSON.stringify(orderData),
    })
    
    return handleApiResponse(response)
  },

  // Get all orders (admin only)
  getAllOrders: async (): Promise<ApiResponse<GetOrdersResponse>> => {
    const response = await fetch(`${BASE_URL}/api/v1/orders`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication
    })
    
    return handleApiResponse(response)
  },

  // Get all orders for the logged-in user
  getMyOrders: async (): Promise<ApiResponse<GetOrdersResponse>> => {
    const response = await fetch(`${BASE_URL}/api/v1/orders/my-orders`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication
    })
    
    return handleApiResponse(response)
  },

  // Get a single order by ID
  getOrderById: async (orderId: string): Promise<ApiResponse<{ order: Order }>> => {
    const response = await fetch(`${BASE_URL}/api/v1/orders/${orderId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication
    })
    
    return handleApiResponse(response)
  },

  // Cancel an order
  cancelOrder: async (orderId: string): Promise<ApiResponse<{ order: Order }>> => {
    const response = await fetch(`${BASE_URL}/api/v1/orders/${orderId}/cancel`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication
    })
    
    return handleApiResponse(response)
  },

  // Update order status (admin only)
  updateOrderStatus: async (
    orderId: string, 
    statusData: UpdateOrderStatusRequest
  ): Promise<ApiResponse<{ order: Order }>> => {
    const response = await fetch(`${BASE_URL}/api/v1/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication
      body: JSON.stringify(statusData),
    })
    
    return handleApiResponse(response)
  },
}
