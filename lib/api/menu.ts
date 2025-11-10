import {
  MenuItem,
  CreateMenuItemRequest,
  UpdateMenuItemRequest,
  CreateReviewRequest,
  MenuResponse,
  SingleMenuResponse,
  MenuFilters,
  ApiResponse,
  Pagination
} from '@/lib/types/menu'
import { getApiBaseUrl } from '@/lib/utils'
import { getAuthHeader } from '@/lib/token-storage'

const BASE_URL = getApiBaseUrl()

// Helper to get headers for FormData requests (can't use getAuthHeaders since we can't set Content-Type)
const getFormDataHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = {}
  const authHeader = getAuthHeader()
  if (authHeader) {
    headers['Authorization'] = authHeader
  }
  return headers
}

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

// Helper function to build query string from filters
const buildQueryString = (filters: MenuFilters): string => {
  const params = new URLSearchParams()
  
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, value.toString())
    }
  })
  
  const queryString = params.toString()
  return queryString ? `?${queryString}` : ''
}

// Menu API functions
export const menuApi = {
  // Create a new menu item with image uploads
  createMenuItem: async (menuData: CreateMenuItemRequest): Promise<ApiResponse<{ menuItem: MenuItem }>> => {
    const formData = new FormData()
    
    // Add text fields
    formData.append('name', menuData.name)
    formData.append('description', menuData.description)
    formData.append('price', menuData.price.toString())
    formData.append('category', menuData.category)
    formData.append('availability', menuData.availability.toString())
    formData.append('featured', menuData.featured.toString())
    
    if (menuData.stock !== undefined) {
      formData.append('stock', menuData.stock.toString())
    }
    
    if (menuData.discount !== undefined) {
      formData.append('discount', menuData.discount.toString())
    }
    
    // Add image files
    menuData.images.forEach((image, index) => {
      formData.append('images', image)
    })

    const headers = getFormDataHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/menu`, {
      method: 'POST',
      credentials: 'include',
      headers,
      body: formData,
    })

    return handleApiResponse(response)
  },

  // Get published menu items with filtering and pagination (Public)
  getMenuItems: async (filters: MenuFilters = {}): Promise<MenuResponse> => {
    const queryString = buildQueryString(filters)
    const response = await fetch(`${BASE_URL}/api/v1/menu${queryString}`, {
      method: 'GET',
      credentials: 'include',
    })
 
    return handleApiResponse(response) 
  },

  // Get featured menu items
  getFeaturedMenuItems: async (): Promise<MenuResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/menu/featured`, {
      method: 'GET',
      credentials: 'include',
    })

    return handleApiResponse(response)
  },

  // Get all published menu items
  getPublishedMenuItems: async (): Promise<MenuResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/menu/published`, {
      method: 'GET',
      credentials: 'include',
    })

    return handleApiResponse(response)
  },

  // Get all menu items including unpublished (Admin only)
  getAllMenuItems: async (filters: MenuFilters = {}): Promise<MenuResponse> => {
    const queryString = buildQueryString(filters)
    const headers = getFormDataHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/menu/all${queryString}`, {
      method: 'GET',
      credentials: 'include',
      headers,
    })

    return handleApiResponse(response)
  },

  // Get a specific menu item by ID
  getMenuItemById: async (id: string): Promise<SingleMenuResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/menu/${id}`, {
      method: 'GET',
      credentials: 'include',
    })

    return handleApiResponse(response)
  },

  // Update a menu item with image uploads
  updateMenuItem: async (id: string, menuData: UpdateMenuItemRequest): Promise<ApiResponse<{ menuItem: MenuItem }>> => {
    const formData = new FormData()
    
    // Add text fields if provided
    if (menuData.name) formData.append('name', menuData.name)
    if (menuData.description) formData.append('description', menuData.description)
    if (menuData.price !== undefined) formData.append('price', menuData.price.toString())
    if (menuData.category) formData.append('category', menuData.category)
    if (menuData.availability !== undefined) formData.append('availability', menuData.availability.toString())
    if (menuData.stock !== undefined) formData.append('stock', menuData.stock.toString())
    if (menuData.featured !== undefined) formData.append('featured', menuData.featured.toString())
    if (menuData.discount !== undefined) formData.append('discount', menuData.discount.toString())
    
    // Add image files if provided
    if (menuData.images && menuData.images.length > 0) {
      menuData.images.forEach((image, index) => {
        formData.append('images', image)
      })
      
      // Only add keepExistingImages if we're adding new images
      if (menuData.keepExistingImages !== undefined) {
        formData.append('keepExistingImages', menuData.keepExistingImages.toString())
      }
    }
    
    // Add imagesToRemove if provided
    if (menuData.imagesToRemove && menuData.imagesToRemove.length > 0) {
      // For FormData, we need to append each URL separately
      menuData.imagesToRemove.forEach((url) => {
        formData.append('imagesToRemove', url)
      })
    }

    const headers = getFormDataHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/menu/${id}`, {
      method: 'PATCH',
      credentials: 'include',
      headers,
      body: formData,
    })

    return handleApiResponse(response)
  },

  // Delete a menu item
  deleteMenuItem: async (id: string): Promise<ApiResponse> => {
    const headers = getFormDataHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/menu/${id}`, {
      method: 'DELETE',
      credentials: 'include',
      headers,
    })

    return handleApiResponse(response)
  },

  // Create a menu item review
  createReview: async (menuItemId: string, reviewData: CreateReviewRequest): Promise<ApiResponse<{ review: any }>> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    const authHeader = getAuthHeader()
    if (authHeader) {
      headers['Authorization'] = authHeader
    }
    
    const response = await fetch(`${BASE_URL}/api/v1/menu/${menuItemId}/reviews`, {
      method: 'POST',
      headers,
      credentials: 'include',
      body: JSON.stringify(reviewData),
    })

    return handleApiResponse(response)
  },

  // Delete specific images from a menu item
  deleteMenuItemImages: async (menuItemId: string, imageUrls: string[]): Promise<ApiResponse> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    const authHeader = getAuthHeader()
    if (authHeader) {
      headers['Authorization'] = authHeader
    }
    
    const response = await fetch(`${BASE_URL}/api/v1/menu/${menuItemId}/images`, {
      method: 'DELETE',
      headers,
      credentials: 'include',
      body: JSON.stringify({ imageUrls }),
    })

    return handleApiResponse(response)
  },

  // Publish a menu item (admin only)
  publishMenuItem: async (id: string): Promise<ApiResponse<{ menuItem: MenuItem }>> => {
    const headers = getFormDataHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/menu/${id}/publish`, {
      method: 'PATCH',
      credentials: 'include',
      headers,
    })

    return handleApiResponse(response)
  },

  // Unpublish a menu item (admin only)
  unpublishMenuItem: async (id: string): Promise<ApiResponse<{ menuItem: MenuItem }>> => {
    const headers = getFormDataHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/menu/${id}/unpublish`, {
      method: 'PATCH',
      credentials: 'include',
      headers,
    })

    return handleApiResponse(response)
  },

  // Toggle publish status of a menu item (admin only)
  togglePublishMenuItem: async (id: string): Promise<ApiResponse<{ menuItem: MenuItem }>> => {
    const headers = getFormDataHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/menu/${id}/toggle-publish`, {
      method: 'PATCH',
      credentials: 'include',
      headers,
    })

    return handleApiResponse(response)
  },
}
