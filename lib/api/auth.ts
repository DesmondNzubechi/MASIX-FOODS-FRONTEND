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

const BASE_URL = getApiBaseUrl()

// Helper function to get auth token from localStorage (fallback)
const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('authToken')
  }
  return null
}

// Helper function to check if user is authenticated (by checking if we have cookies)
const isAuthenticated = (): boolean => {
  if (typeof window !== 'undefined') {
    // Check if we have any cookies that might indicate authentication
    // This is a basic check - the server will validate the actual JWT
    return document.cookie.length > 0 && (
      document.cookie.includes('token') || 
      document.cookie.includes('jwt') || 
      document.cookie.includes('auth') ||
      document.cookie.includes('session')
    )
  }
  return false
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
      credentials: 'include', // Include cookies in the request
      body: JSON.stringify(userData),
    })
    
    return handleApiResponse(response)
  },

  // Login user
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await fetch(`${BASE_URL}/api/v1/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Important: Include cookies in the request
      body: JSON.stringify(credentials),
    })
    
    const data = await handleApiResponse(response)
    
    // No localStorage handling - authentication is purely cookie-based
    return data
  },

  // Fetch current user details
  fetchMe: async (): Promise<ApiResponse<{ user: User }>> => {
    console.log('API: fetchMe called')
    
    // Check if we have cookies (cookie-based authentication only)
    const hasCookies = typeof window !== 'undefined' && document.cookie.length > 0
    
    console.log('API: Has cookies:', hasCookies)
    console.log('API: Cookie content:', typeof window !== 'undefined' ? document.cookie : 'N/A')
    
    // Prepare headers
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    console.log('API: Making request to fetchMe endpoint with credentials')
    const response = await fetch(`${BASE_URL}/api/v1/auth/fetchMe`, {
      method: 'GET',
      headers,
      credentials: 'include', // Important: Include cookies in the request
    })
    
    console.log('API: fetchMe response status:', response.status)
    const result = await handleApiResponse(response)
    console.log('API: fetchMe result:', result)
    
    return result
  },

  // Update user profile
  updateMe: async (userData: UpdateProfileRequest): Promise<ApiResponse<{ user: User }>> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    const response = await fetch(`${BASE_URL}/api/v1/auth/updateMe`, {
      method: 'PATCH',
      headers,
      credentials: 'include', // Include cookies in the request
      body: JSON.stringify(userData),
    })
    
    return handleApiResponse(response)
  },

  // Change password
  changePassword: async (passwordData: ChangePasswordRequest): Promise<ApiResponse> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    const response = await fetch(`${BASE_URL}/api/v1/auth/changePassword`, {
      method: 'PATCH',
      headers,
      credentials: 'include', // Include cookies in the request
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
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    const response = await fetch(`${BASE_URL}/api/v1/auth/logout`, {
      method: 'POST',
      headers,
      credentials: 'include', // Include cookies in the request
    })
    
    return handleApiResponse(response)
  },

  // Make user admin
  makeUserAdmin: async (userId: string): Promise<ApiResponse> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    const response = await fetch(`${BASE_URL}/api/v1/auth/makeUserAdmin/${userId}`, {
      method: 'PATCH',
      headers,
      credentials: 'include', // Include cookies in the request
    })
    
    return handleApiResponse(response)
  },

  // Google OAuth
  initiateGoogleAuth: (): void => {
    window.location.href = `${BASE_URL}/api/v1/auth/google`
  },

  // Link Google account
  linkGoogleAccount: async (): Promise<ApiResponse> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    const response = await fetch(`${BASE_URL}/api/v1/auth/link-google`, {
      method: 'POST',
      headers,
      credentials: 'include', // Include cookies in the request
    })
    
    return handleApiResponse(response)
  },

  // Unlink Google account
  unlinkGoogleAccount: async (): Promise<ApiResponse> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    const response = await fetch(`${BASE_URL}/api/v1/auth/unlink-google`, {
      method: 'POST',
      headers,
      credentials: 'include', // Include cookies in the request
    })
    
    return handleApiResponse(response)
  },
}

// Helper function to check if user is authenticated (exported)
export { isAuthenticated as checkIsAuthenticated }

// Helper function to get auth token
export const getToken = (): string | null => {
  return getAuthToken()
}
