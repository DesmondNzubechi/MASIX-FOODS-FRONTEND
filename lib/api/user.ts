import { getApiBaseUrl } from '@/lib/utils'
import {
  CreateDeliveryAddressRequest,
  UpdateDeliveryAddressRequest,
  DeliveryAddressesResponse,
  ApiResponse,
  DeliveryAddress,
} from '@/lib/types/user'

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
  if (!response.ok) {
    const errorMessage = data.message || data.error?.message || 'An error occurred'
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

// User API functions for delivery addresses
export const userApi = {
  // Get user's delivery addresses
  getDeliveryAddresses: async (): Promise<DeliveryAddressesResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/user/delivery-addresses`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication
    })
    
    return handleApiResponse(response)
  },

  // Add a new delivery address
  addDeliveryAddress: async (
    addressData: CreateDeliveryAddressRequest
  ): Promise<ApiResponse<{ address: DeliveryAddress }>> => {
    const response = await fetch(`${BASE_URL}/api/v1/user/delivery-addresses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication
      body: JSON.stringify(addressData),
    })
    
    return handleApiResponse(response)
  },

  // Update a delivery address
  updateDeliveryAddress: async (
    addressId: string,
    addressData: UpdateDeliveryAddressRequest
  ): Promise<ApiResponse<{ address: DeliveryAddress }>> => {
    const response = await fetch(`${BASE_URL}/api/v1/user/delivery-addresses/${addressId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication
      body: JSON.stringify(addressData),
    })
    
    return handleApiResponse(response)
  },

  // Delete a delivery address
  deleteDeliveryAddress: async (
    addressId: string
  ): Promise<ApiResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/user/delivery-addresses/${addressId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication
    })
    
    return handleApiResponse(response)
  },
}

