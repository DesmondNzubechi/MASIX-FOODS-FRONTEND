export interface ReviewCreate {
  menuItemId: string
  rating: number // 1-5
  comment: string // 10-1000 characters
}

export interface Review {
  _id: string
  user: string | ReviewUser
  menuItem: string | ReviewMenuItem
  rating: number
  comment: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  updatedAt: string
}

export interface ReviewUser {
  _id: string
  fullName: string
  email: string
}

export interface ReviewMenuItem {
  _id: string
  name: string
  price: number
}

export interface ReviewResponse {
  status: 'success' | 'error' | 'fail'
  message?: string
  data?: {
    review: Review
  }
}

export interface ReviewsListResponse {
  status: 'success' | 'error' | 'fail'
  message?: string
  results: number
  data?: {
    reviews: Review[]
  }
}

export interface ReviewsPaginatedResponse {
  status: 'success' | 'error' | 'fail'
  message?: string
  results: number
  total: number
  pagination: {
    currentPage: number
    totalPages: number
    totalItems: number
    itemsPerPage: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
  data?: {
    reviews: Review[]
  }
}

export interface ReviewStatusUpdate {
  status: 'approved' | 'rejected'
}

export interface ReviewFilters {
  page?: number
  limit?: number
  status?: 'pending' | 'approved' | 'rejected'
  menuItemId?: string
  userId?: string
}

export interface ApiResponse<T = any> {
  status: 'success' | 'error' | 'fail'
  message?: string
  data?: T
}
