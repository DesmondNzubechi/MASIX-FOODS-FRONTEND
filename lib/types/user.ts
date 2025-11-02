export interface DeliveryAddress {
  _id?: string
  street: string
  city: string
  state: string
  country: string
  zipCode: string
  phoneNumber: string
  isDefault?: boolean
  deliveryInstructions?: string
}

export interface CreateDeliveryAddressRequest {
  street: string
  city: string
  state: string
  country: string
  zipCode: string
  phoneNumber: string
  isDefault?: boolean
  deliveryInstructions?: string
}

export interface UpdateDeliveryAddressRequest {
  street?: string
  city?: string
  state?: string
  country?: string
  zipCode?: string
  phoneNumber?: string
  isDefault?: boolean
  deliveryInstructions?: string
}

export interface DeliveryAddressesResponse {
  status: 'success' | 'error' | 'fail'
  message: string
  data?: {
    data: {
      addresses: DeliveryAddress[]
      count?: number
    }
  }
}

export interface ApiResponse<T = any> {
  status: 'success' | 'error' | 'fail'
  message: string
  data?: T
  success?: boolean
}

