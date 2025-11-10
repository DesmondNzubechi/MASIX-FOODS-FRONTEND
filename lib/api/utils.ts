/**
 * Shared API utilities for authentication headers
 * 
 * Provides a centralized way to get authentication headers for all API requests.
 * Supports dual authentication: cookies (for desktop) and Authorization header (for mobile/iOS).
 */

import { getAuthHeader } from '@/lib/token-storage'

/**
 * Get authentication headers for API requests
 * Includes both Authorization header (for mobile/iOS) and Content-Type
 * 
 * @returns Headers object with Authorization and Content-Type
 */
export const getAuthHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  
  // Add Authorization header if token exists (for mobile/iOS browsers)
  const authHeader = getAuthHeader()
  if (authHeader) {
    headers['Authorization'] = authHeader
  }
  
  return headers
}

