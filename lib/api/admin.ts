import {
  DashboardResponse,
  AnalyticsResponse,
  MonthlySalesResponse,
  TopMenuItemsResponse,
  SalesByCategoryResponse,
  CustomerDemographicsResponse,
  InventoryStatusResponse,
  UsersResponse,
  UpdateUserRoleRequest,
  UpdateUserRoleResponse,
  ReviewsResponse,
} from '@/lib/types/admin';
import { getApiBaseUrl } from '@/lib/utils'
import { getAuthHeaders } from './utils'

const BASE_URL = `${getApiBaseUrl()}/api/v1/admin`;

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
    let errorMessage = data.message || data.error?.message || 'An error occurred'
    
    // Handle specific timeout errors
    if (errorMessage.includes('buffering timed out') || errorMessage.includes('timeout')) {
      errorMessage = 'Database query timed out. Please try again or contact support if the issue persists.'
    }
    
    throw new Error(errorMessage)
  }
  
  // Normalize response format - backend uses 'status' instead of 'success'
  if (data.status === 'success') {
    data.success = true
  } else if (data.status === 'error' || data.status === 'fail') {
    data.success = false
    // For failed responses, throw an error
    let errorMessage = data.message || 'An error occurred'
    
    // Handle specific timeout errors
    if (errorMessage.includes('buffering timed out') || errorMessage.includes('timeout')) {
      errorMessage = 'Database query timed out. Please try again or contact support if the issue persists.'
    }
    
    throw new Error(errorMessage)
  }
  
  return data
}

export const adminApi = {
  // Dashboard Overview
  getDashboardOverview: async (): Promise<DashboardResponse> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout
    const headers = getAuthHeaders()
    
    try {
      const response = await fetch(`${BASE_URL}/dashboard`, {
        method: 'GET',
        credentials: 'include',
        headers,
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      return handleApiResponse<DashboardResponse>(response);
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      throw error;
    }
  },

  // Complete Analytics
  getAnalytics: async (): Promise<AnalyticsResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/analytics`, {
      method: 'GET',
      credentials: 'include',
      headers,
    });

    return handleApiResponse<AnalyticsResponse>(response);
  },

  // Monthly Sales Data
  getMonthlySales: async (): Promise<MonthlySalesResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/analytics/monthly-sales`, {
      method: 'GET',
      credentials: 'include',
      headers,
    });

    return handleApiResponse<MonthlySalesResponse>(response);
  },

  // Top Performing Menu Items
  getTopMenuItems: async (): Promise<TopMenuItemsResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/analytics/top-menu-items`, {
      method: 'GET',
      credentials: 'include',
      headers,
    });

    return handleApiResponse<TopMenuItemsResponse>(response);
  },

  // Sales by Category
  getSalesByCategory: async (): Promise<SalesByCategoryResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/analytics/sales-by-category`, {
      method: 'GET',
      credentials: 'include',
      headers,
    });

    return handleApiResponse<SalesByCategoryResponse>(response);
  },

  // Customer Demographics
  getCustomerDemographics: async (): Promise<CustomerDemographicsResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/analytics/customer-demographics`, {
      method: 'GET',
      credentials: 'include',
      headers,
    });

    return handleApiResponse<CustomerDemographicsResponse>(response);
  },

  // Inventory Status
  getInventoryStatus: async (): Promise<InventoryStatusResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/analytics/inventory-status`, {
      method: 'GET',
      credentials: 'include',
      headers,
    });

    return handleApiResponse<InventoryStatusResponse>(response);
  },

  // User Management
  getAllUsers: async (page: number = 1, limit: number = 10, search?: string): Promise<UsersResponse> => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    if (search) {
      params.append('search', search);
    }

    const headers = getAuthHeaders()

    const response = await fetch(`${BASE_URL}/users?${params}`, {
      method: 'GET',
      credentials: 'include',
      headers,
    });

    return handleApiResponse<UsersResponse>(response);
  },

  updateUserRole: async (userId: string, roleData: UpdateUserRoleRequest): Promise<UpdateUserRoleResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/users/${userId}/role`, {
      method: 'PATCH',
      credentials: 'include',
      headers,
      body: JSON.stringify(roleData),
    });

    return handleApiResponse<UpdateUserRoleResponse>(response);
  },

  // Review Management
  getAllReviews: async (page: number = 1, limit: number = 10, status?: string): Promise<ReviewsResponse> => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    if (status) {
      params.append('status', status);
    }

    const headers = getAuthHeaders()

    const response = await fetch(`${BASE_URL}/reviews?${params}`, {
      method: 'GET',
      credentials: 'include',
      headers,
    });

    return handleApiResponse<ReviewsResponse>(response);
  },
};
