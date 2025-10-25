export interface ContactCreate {
  name: string
  email: string
  phone: string
  subject: string
  message: string
  category?: 'general' | 'support' | 'complaint' | 'suggestion' | 'partnership' | 'other'
  source?: 'website' | 'mobile' | 'api'
  ipAddress?: string
  userAgent?: string
}

export interface Contact {
  _id: string
  name: string
  email: string
  phone: string
  subject: string
  message: string
  category: string
  source: string
  ipAddress?: string
  userAgent?: string
  status: 'pending' | 'in_progress' | 'resolved' | 'closed'
  createdAt: string
  updatedAt: string
  __v: number
}

export interface ContactResponse {
  status: 'success' | 'error' | 'fail'
  message: string
  data?: {
    contact: Contact
  }
}

export interface ApiResponse<T = any> {
  status: 'success' | 'error' | 'fail'
  message: string
  data?: T
}
