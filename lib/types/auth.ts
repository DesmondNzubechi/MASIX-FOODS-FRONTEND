export interface DeliveryAddressForUser {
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

export interface User {
  _id?: string
  id: string
  fullName: string
  email: string
  phoneNumber: string
  isEmailVerified: boolean
  role: 'user' | 'admin'
  googleId?: string
  createdAt: string
  updatedAt: string
  deliveryAddresses?: DeliveryAddressForUser[] // Delivery addresses from the backend
}

export interface RegisterRequest {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  phoneNumber: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface AuthResponse {
  success: boolean
  message: string
  data?: {
    user: User
    token: string
  }
}

export interface VerifyEmailRequest {
  email: string
  verificationCode: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
  confirmNewPassword: string
}

export interface UpdateProfileRequest {
  email?: string
  fullName?: string
  phoneNumber?: string
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ResetPasswordRequest {
  token: string
  newPassword: string
  confirmNewPassword: string
}

export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
}
