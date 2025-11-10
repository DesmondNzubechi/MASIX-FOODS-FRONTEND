import {
  ReviewCreate,
  ReviewResponse,
  ReviewsListResponse,
  ReviewsPaginatedResponse,
  ReviewStatusUpdate,
  ReviewFilters,
  ApiResponse,
} from '@/lib/types/review'
import { getApiBaseUrl } from '@/lib/utils'
import { getAuthHeaders } from './utils'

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

// Helper function to build query string from filters
const buildQueryString = (filters: ReviewFilters = {}) => {
  const params = new URLSearchParams()
  
  if (filters.page) params.append('page', filters.page.toString())
  if (filters.limit) params.append('limit', filters.limit.toString())
  if (filters.status) params.append('status', filters.status)
  if (filters.menuItemId) params.append('menuItemId', filters.menuItemId)
  if (filters.userId) params.append('userId', filters.userId)
  
  const queryString = params.toString()
  return queryString ? `?${queryString}` : ''
}

// Review API functions
export const reviewApi = {
  // Create a new review
  createReview: async (reviewData: ReviewCreate): Promise<ReviewResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/reviews`, {
      method: 'POST',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
      body: JSON.stringify(reviewData),
    })
    
    return handleApiResponse(response)
  },

  // Get reviews for a specific menu item
  getReviewsForMenuItem: async (menuItemId: string): Promise<ReviewsListResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/reviews/menu-item/${menuItemId}`, {
      method: 'GET',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
    })
    
    return handleApiResponse(response)
  },

  // Delete a review
  deleteReview: async (reviewId: string): Promise<ApiResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/reviews/${reviewId}`, {
      method: 'DELETE',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
    })
    
    return handleApiResponse(response)
  },

  // Get pending reviews (Admin only)
  getPendingReviews: async (): Promise<ReviewsListResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/reviews/pending`, {
      method: 'GET',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
    })
    
    return handleApiResponse(response)
  },

  // Get all reviews with filters (Admin only)
  getAllReviews: async (filters: ReviewFilters = {}): Promise<ReviewsPaginatedResponse> => {
    const queryString = buildQueryString(filters)
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/reviews/all${queryString}`, {
      method: 'GET',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
    })
    
    return handleApiResponse(response)
  },

  // Update review status (Admin only)
  updateReviewStatus: async (reviewId: string, statusData: ReviewStatusUpdate): Promise<ReviewResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/reviews/${reviewId}/status`, {
      method: 'PATCH',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
      body: JSON.stringify(statusData),
    })
    
    return handleApiResponse(response)
  },
}
