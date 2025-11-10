export interface OrderItem {
  _id: string
  menuItem: {
    _id: string
    name: string
    description: string
    price: number
    category: string
    images: string[]
    availability: boolean
    ratings: number
    numReviews: number
    featured: boolean
    discount: number
    published: boolean
    reviews: any[]
    createdAt: string
    updatedAt: string
    __v: number
  }
  quantity: number
  price: number
  name: string
  specialInstructions?: string
}

export interface DeliveryAddress {
  street: string
  city: string
  state: string
  country: string
  zipCode: string
  phoneNumber: string
  deliveryInstructions?: string
}

export interface CustomerInfo {
  fullName: string
  email: string
  phoneNumber: string
}

export interface CreateOrderRequest {
  items: {
    menuItem: string // Menu item ID
    quantity: number
    price: number
    name: string
    specialInstructions?: string
  }[]
  deliveryAddress: DeliveryAddress
  orderType: 'delivery' | 'pickup'
  paymentMethod: 'paystack' | 'cash_on_delivery'
  deliveryFee?: number
  customerInfo?: CustomerInfo // Required for unauthenticated users, optional for authenticated
}

export interface Order {
  _id: string
  user?: {
    _id: string
    fullName: string
    email: string
    phoneNumber?: string
    role: string
    profileImage?: string | null
    emailVerified?: boolean
    isEmailVerified?: boolean
    deliveryAddresses?: any[]
    createdAt: string
    updatedAt: string
    __v?: number
    emailVerificationCode?: string | null
    emailVerificationCodeExpires?: string | null
  }
  items: OrderItem[]
  totalAmount: number
  status: 'pending_payment' | 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'picked_up' | 'cancelled'
  paymentStatus?: 'pending' | 'completed' | 'failed' | 'refunded'
  orderType: 'delivery' | 'pickup'
  deliveryAddress?: DeliveryAddress
  customerInfo?: CustomerInfo // For guest orders
  deliveryFee?: number
  paymentMethod: 'paystack' | 'cash_on_delivery'
  paymentReference?: string
  createdAt: string
  updatedAt: string
  __v?: number
} 

export interface PaymentInfo {
  authorizationUrl: string
  reference: string
}

export interface CreateOrderResponse {
  order: Order
  payment: PaymentInfo
}

export interface GetOrdersResponse {
  orders: Order[]
  results: number
}

export interface UpdateOrderStatusRequest {
  status: 'pending_payment' | 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'picked_up' | 'cancelled'
}

export interface ApiResponse<T = any> {
  status: 'success' | 'error' | 'fail'
  message: string
  data?: T
  results?: number
}
