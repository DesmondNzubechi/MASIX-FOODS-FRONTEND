import {
  User,
  RegisterRequest,
  LoginRequest,
  AuthResponse,
  VerifyEmailRequest,
  ChangePasswordRequest,
  UpdateProfileRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ApiResponse,
} from '@/lib/types/auth'
import { getApiBaseUrl } from '@/lib/utils'
import { setToken, clearToken, hasToken } from '@/lib/token-storage'
import { getAuthHeaders } from './utils'

const BASE_URL = getApiBaseUrl()

// Legacy function for backward compatibility - now uses token storage
const isAuthenticated = (): boolean => {
  return hasToken()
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

// Auth API functions
export const authApi = {
  // Register a new user
  register: async (userData: RegisterRequest): Promise<ApiResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for desktop browsers
      body: JSON.stringify(userData),
    })
    
    const data = await handleApiResponse(response)
    
    // Store token from response if provided (some backends return token on registration)
    if (data.success && data.data?.token) {
      setToken(data.data.token)
    }
    
    return data
  },

  // Login user
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for desktop browsers
      body: JSON.stringify(credentials),
    })
    
    const data = await handleApiResponse(response)
    
    // Store token from response for mobile/iOS browsers (dual authentication)
    if (data.success && data.data?.token) {
      setToken(data.data.token)
    }
    
    return data
  },

  // Fetch current user details
  fetchMe: async (): Promise<ApiResponse<{ user: User }>> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/api/v1/auth/fetchMe`, {
      method: 'GET',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
    })
    
    const result = await handleApiResponse(response)
    
    // If response includes a new token (e.g., after refresh), update it
    if (result.success && result.data?.token) {
      setToken(result.data.token)
    }
    
    return result
  },

  // Update user profile
  updateMe: async (userData: UpdateProfileRequest): Promise<ApiResponse<{ user: User }>> => {
    const headers = getAuthHeaders()

    const response = await fetch(`${BASE_URL}/api/v1/auth/updateMe`, {
      method: 'PATCH',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
      body: JSON.stringify(userData),
    })
    
    return handleApiResponse(response)
  },

  // Change password
  changePassword: async (passwordData: ChangePasswordRequest): Promise<ApiResponse> => {
    const headers = getAuthHeaders()

    const response = await fetch(`${BASE_URL}/api/v1/auth/changePassword`, {
      method: 'PATCH',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
      body: JSON.stringify(passwordData),
    })
    
    return handleApiResponse(response)
  },

  // Forgot password
  forgotPassword: async (emailData: ForgotPasswordRequest): Promise<ApiResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/auth/forgotPassword`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailData),
    })
    
    return handleApiResponse(response)
  },

  // Reset password with token
  resetPassword: async (token: string, passwordData: { newPassword: string; confirmNewPassword: string }): Promise<ApiResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/auth/resetPassword/${token}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(passwordData),
    })
    
    return handleApiResponse(response)
  },

  // Verify email
  verifyEmail: async (verificationData: VerifyEmailRequest): Promise<ApiResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/auth/verifyEmail`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(verificationData),
    })
    
    return handleApiResponse(response)
  },

  // Send verification code
  sendVerificationCode: async (email: string): Promise<ApiResponse> => {
    const response = await fetch(`${BASE_URL}/sendVerificationCode`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    })
    
    return handleApiResponse(response)
  },

  // Logout user
  logout: async (): Promise<ApiResponse> => {
    const headers = getAuthHeaders()

    const response = await fetch(`${BASE_URL}/api/v1/auth/logout`, {
      method: 'POST',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
    })
    
    // Clear token after logout
    clearToken()
    
    return handleApiResponse(response)
  },

  // Make user admin
  makeUserAdmin: async (userId: string): Promise<ApiResponse> => {
    const headers = getAuthHeaders()

    const response = await fetch(`${BASE_URL}/api/v1/auth/makeUserAdmin/${userId}`, {
      method: 'PATCH',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
    })
    
    return handleApiResponse(response)
  },

  // Google OAuth
  initiateGoogleAuth: (): void => {
    window.location.href = `${BASE_URL}/api/v1/auth/google`
  },

  // Link Google account
  linkGoogleAccount: async (): Promise<ApiResponse> => {
    const headers = getAuthHeaders()

    const response = await fetch(`${BASE_URL}/api/v1/auth/link-google`, {
      method: 'POST',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
    })
    
    // Update token if response includes one
    const data = await handleApiResponse(response)
    if (data.success && data.data?.token) {
      setToken(data.data.token)
    }
    
    return data
  },

  // Unlink Google account
  unlinkGoogleAccount: async (): Promise<ApiResponse> => {
    const headers = getAuthHeaders()

    const response = await fetch(`${BASE_URL}/api/v1/auth/unlink-google`, {
      method: 'POST',
      headers,
      credentials: 'include', // Include cookies for desktop browsers
    })
    
    return handleApiResponse(response)
  },
}

// Helper function to check if user is authenticated (exported)
export { isAuthenticated as checkIsAuthenticated }

// Export token management functions
export { getToken, setToken, clearToken, hasToken } from '@/lib/token-storage'
