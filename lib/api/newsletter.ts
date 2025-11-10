import {
  NewsletterSubscription,
  NewsletterSubscriptionResponse,
  NewsletterSubscribersResponse,
  BulkEmailRequest,
  BulkEmailResponse,
} from '@/lib/types/newsletter';
import { getApiBaseUrl } from '@/lib/utils'
import { getAuthHeaders } from './utils'

const BASE_URL = `${getApiBaseUrl()}/api/v1/newsletter`;

// Local handleApiResponse function to avoid import issues
const handleApiResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }
  
  const data = await response.json();
  
  // Check for API-level errors (status: "fail" or "error")
  if (data.status === 'fail' || data.status === 'error') {
    throw new Error(data.message || 'API request failed');
  }
  
  return data;
};

export const newsletterApi = {
  // Subscribe to Newsletter (Public)
  subscribe: async (subscriptionData: NewsletterSubscription): Promise<NewsletterSubscriptionResponse> => {
    const response = await fetch(`${BASE_URL}/subscribe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(subscriptionData),
    });

    return handleApiResponse<NewsletterSubscriptionResponse>(response);
  },

  // Get All Subscribers (Admin Only)
  getAllSubscribers: async (
    page: number = 1,
    limit: number = 50,
    tags?: string
  ): Promise<NewsletterSubscribersResponse> => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    if (tags) {
      params.append('tags', tags);
    }

    const headers = getAuthHeaders()

    const response = await fetch(`${BASE_URL}/subscribers?${params}`, {
      method: 'GET',
      credentials: 'include',
      headers,
    });

    return handleApiResponse<NewsletterSubscribersResponse>(response);
  },

  // Send Bulk Email (Admin Only)
  sendBulkEmail: async (emailData: BulkEmailRequest): Promise<BulkEmailResponse> => {
    const headers = getAuthHeaders()
    
    const response = await fetch(`${BASE_URL}/bulk-email`, {
      method: 'POST',
      credentials: 'include',
      headers,
      body: JSON.stringify(emailData),
    });

    return handleApiResponse<BulkEmailResponse>(response);
  },
};
