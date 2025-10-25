import {
  ContactCreate,
  ContactResponse,
  ApiResponse,
} from '@/lib/types/contact'

const BASE_URL = 'http://localhost:5000'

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

// Contact API functions
export const contactApi = {
  // Submit a contact form
  submitContact: async (contactData: ContactCreate): Promise<ApiResponse<{ contact: any }>> => {
    const response = await fetch(`${BASE_URL}/api/v1/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for authentication if available
      body: JSON.stringify(contactData),
    })
    
    return handleApiResponse(response)
  },
}
