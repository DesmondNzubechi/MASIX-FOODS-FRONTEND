export interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  availability: boolean;
  stock?: number;
  ratings: number;
  numReviews: number;
  featured: boolean;
  discount?: number;
  published: boolean;
  reviews: Review[];
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  _id: string;
  user: {
    _id: string;
    name: string;
  };
  rating: number;
  comment: string;
  createdAt: string;
}

export interface CreateMenuItemRequest {
  name: string;
  description: string;
  price: number;
  category: string;
  images: File[];
  availability: boolean;
  stock?: number;
  featured: boolean;
  discount?: number;
}

export interface UpdateMenuItemRequest {
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  images?: File[];
  availability?: boolean;
  stock?: number;
  featured?: boolean;
  discount?: number;
  keepExistingImages?: boolean;
  imagesToRemove?: string[];
}

export interface CreateReviewRequest {
  rating: number;
  comment: string;
}

export interface MenuResponse {
  status: string;
  message: string;
  data: {
    data: {
      menuItems: MenuItem[];
      pagination: Pagination;
    };
  };
}

export interface SingleMenuResponse {
  status: string;
  message: string;
  data: {
    data: MenuItem;
  };
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface MenuFilters {
  category?: string;
  featured?: boolean;
  availability?: boolean;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ApiResponse<T = any> {
  status: string;
  message?: string;
  data?: T;
  success?: boolean;
}
