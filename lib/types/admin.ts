// Admin Dashboard Types
export interface DashboardOverview {
  sales: {
    today: {
      total: number;
      count: number;
    };
    weekly: {
      total: number;
      count: number;
    };
    total: number;
  };
  recentOrders: RecentOrder[];
  lowStockMenuItems: LowStockMenuItem[];
  pendingReviews: PendingReview[];
}

export interface RecentOrder {
  _id: string;
  user: {
    _id: string;
    fullName: string;
    email: string;
  };
  customerInfo: {
    fullName: string;
    email: string;
    phoneNumber: string;
  };
  totalAmount: number;
  status: string;
  paymentStatus: string;
  orderType: string;
  createdAt: string;
}

export interface LowStockMenuItem {
  _id: string;
  name: string;
  stock: number;
  price: number;
}

export interface PendingReview {
  _id: string;
  user: {
    _id: string;
    fullName: string;
  };
  menuItem: {
    _id: string;
    name: string;
  };
  rating: number;
  comment: string;
  status: string;
  createdAt: string;
}

// Analytics Types
export interface AnalyticsOverview {
  monthlySales: MonthlySales[];
  topMenuItems: TopMenuItem[];
  salesByCategory: SalesByCategory[];
  customerDemographics: CustomerDemographics;
  inventoryStatus: InventoryStatus[];
}

export interface MonthlySales {
  month: string;
  totalSales: number;
  orderCount: number;
}

export interface TopMenuItem {
  _id: string;
  name: string;
  totalSold: number;
  totalRevenue: number;
}

export interface SalesByCategory {
  category: string;
  totalSales: number;
  orderCount: number;
  percentage: number;
}

export interface CustomerDemographics {
  totalCustomers: number;
  newCustomers: number;
  returningCustomers: number;
  averageOrderValue: number;
  topCities: TopCity[];
  ageGroups?: AgeGroup[];
}

export interface TopCity {
  city: string;
  orderCount: number;
  totalSales: number;
}

export interface AgeGroup {
  ageGroup: string;
  count: number;
  percentage: number;
}

export interface InventoryStatus {
  category: string;
  totalMenuItems: number;
  lowStock: number;
  outOfStock: number;
  averageStock: number;
}

// API Response Types
export interface DashboardResponse {
  status: string;
  data: DashboardOverview;
}

export interface AnalyticsResponse {
  status: string;
  data: AnalyticsOverview;
}

export interface MonthlySalesResponse {
  status: string;
  data: MonthlySales[];
}

export interface TopMenuItemsResponse {
  status: string;
  data: TopMenuItem[];
}

export interface SalesByCategoryResponse {
  status: string;
  data: SalesByCategory[];
}

export interface CustomerDemographicsResponse {
  status: string;
  data: CustomerDemographics;
}

export interface InventoryStatusResponse {
  status: string;
  data: InventoryStatus[];
}

// User Management Types
export interface AdminUser {
  _id: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  role: 'user' | 'admin';
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UsersResponse {
  status: string;
  results: number;
  total: number;
  data: {
    users: AdminUser[];
  };
}

export interface UpdateUserRoleRequest {
  role: 'user' | 'admin';
}

export interface UpdateUserRoleResponse {
  status: string;
  message: string;
  data: {
    user: AdminUser;
  };
}

// Review Management Types
export interface ReviewUser {
  _id: string;
  fullName: string;
}

export interface ReviewMenuItem {
  _id: string;
  name: string;
}

export interface AdminReview {
  _id: string;
  user: ReviewUser;
  menuItem: ReviewMenuItem;
  rating: number;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface ReviewsResponse {
  status: string;
  results: number;
  total: number;
  data: {
    reviews: AdminReview[];
  };
}
