/**
 * Token Storage Utility
 * 
 * Manages JWT token storage in memory (for security) and localStorage (for persistence).
 * Tokens stored in memory are cleared on page refresh, while localStorage provides
 * persistence across sessions. This supports both desktop (cookie-based) and mobile
 * (header-based) authentication.
 */

let memoryToken: string | null = null

const TOKEN_STORAGE_KEY = 'authToken'

/**
 * Store token in both memory and localStorage
 */
export const setToken = (token: string | null): void => {
  memoryToken = token
  
  if (typeof window !== 'undefined') {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
    }
  }
}

/**
 * Get token from memory first, then fallback to localStorage
 */
export const getToken = (): string | null => {
  // Return memory token if available (most secure, cleared on refresh)
  if (memoryToken) {
    return memoryToken
  }
  
  // Fallback to localStorage for persistence across page refreshes
  if (typeof window !== 'undefined') {
    const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY)
    if (storedToken) {
      // Restore to memory for subsequent calls
      memoryToken = storedToken
      return storedToken
    }
  }
  
  return null
}

/**
 * Clear token from both memory and localStorage
 */
export const clearToken = (): void => {
  memoryToken = null
  
  if (typeof window !== 'undefined') {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
  }
}

/**
 * Check if a token exists
 */
export const hasToken = (): boolean => {
  return getToken() !== null
}

/**
 * Get Authorization header value
 */
export const getAuthHeader = (): string | null => {
  const token = getToken()
  return token ? `Bearer ${token}` : null
}

