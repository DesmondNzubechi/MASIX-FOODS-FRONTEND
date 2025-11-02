"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, authApi, isAuthenticated } from '@/lib/api/auth'
import { ConfirmationModal } from '@/components/ui/confirmation-modal'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (userData: any) => Promise<void>
  logout: () => Promise<void>
  showLogoutModal: () => void
  updateUser: (userData: any) => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isInitialized, setIsInitialized] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  const refreshUser = async () => {
    try {
      console.log('AuthProvider: Starting refreshUser')
      
      // Check if user was explicitly logged out
      if (typeof window !== 'undefined') {
        const wasLoggedOut = localStorage.getItem('wasLoggedOut')
        if (wasLoggedOut === 'true') {
          console.log('AuthProvider: User was logged out, skipping refresh')
          localStorage.removeItem('wasLoggedOut')
          setUser(null)
          return
        }
      }
      
      // Check for cookies (cookie-based authentication only)
      const hasCookies = typeof window !== 'undefined' && document.cookie.length > 0
      
      console.log('AuthProvider: Cookies found:', hasCookies)
      console.log('AuthProvider: Cookie content:', typeof window !== 'undefined' ? document.cookie : 'N/A')
      
      // Always try to fetch user data - let the backend handle authentication via cookies
      console.log('AuthProvider: Calling fetchMe with credentials')
      try {
        const response = await authApi.fetchMe()
        console.log('AuthProvider: fetchMe response:', response)
        
        if (response.success && response.data) {
          console.log('AuthProvider: Setting user from response:', response.data.user)
          setUser(response.data.user)
        } else {
          console.log('AuthProvider: Invalid response, clearing user')
          setUser(null)
        }
      } catch (apiError) {
        console.error('AuthProvider: API call failed:', apiError)
        // Check if it's a network error or invalid token
        if (apiError instanceof Error) {
          if (apiError.message.includes('401') || apiError.message.includes('Unauthorized')) {
            console.log('AuthProvider: Token expired or invalid, clearing user')
            setUser(null)
          } else {
            console.log('AuthProvider: Network or server error, clearing user')
            setUser(null)
          }
        } else {
          console.log('AuthProvider: Unknown error, clearing user')
          setUser(null)
        }
      }
    } catch (error) {
      console.error('AuthProvider: Failed to fetch user:', error)
      setUser(null)
    }
  }

  useEffect(() => {
    const initializeAuth = async () => {
      console.log('AuthProvider: Initializing authentication')
      setIsLoading(true)
      
      try {
        await refreshUser()
      } catch (error) {
        console.error('AuthProvider: Initialization error:', error)
      } finally {
        setIsLoading(false)
        setIsInitialized(true)
        console.log('AuthProvider: Initialization complete')
      }
    }

    // Only initialize once
    if (!isInitialized) {
      console.log('AuthProvider: Starting initialization (not initialized yet)')
      initializeAuth()
    } else {
      console.log('AuthProvider: Already initialized, skipping initialization')
    }

    // Listen for storage changes (e.g., token updated in another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'authToken') {
        console.log('AuthProvider: Token changed in storage, refreshing user')
        refreshUser()
      }
    }

    window.addEventListener('storage', handleStorageChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [isInitialized])

  const login = async (email: string, password: string) => {
    try {
      console.log('Auth context: Starting login process')
      const response = await authApi.login({ email, password })
      console.log('Auth context: Login response:', response)
      if (response.success && response.data) {
        console.log('Auth context: Setting user:', response.data.user)
        setUser(response.data.user)
      } else {
        throw new Error(response.message || 'Login failed')
      }
    } catch (error) {
      console.error('Auth context: Login error:', error)
      throw error
    }
  }

  const register = async (userData: any) => {
    try {
      const response = await authApi.register(userData)
      if (!response.success) {
        throw new Error(response.message || 'Registration failed')
      }
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    try {
      console.log('AuthProvider: Starting logout process')
      await authApi.logout()
      console.log('AuthProvider: Logout API call successful')
    } catch (error) {
      console.error('Logout error:', error)
      // Even if API call fails, we should still clear local state
    } finally {
      // Clear user state immediately
      setUser(null)
      setShowLogoutConfirm(false)
      
      // Clear any stored tokens/cookies
      if (typeof window !== 'undefined') {
        // Set flag to prevent re-authentication
        localStorage.setItem('wasLoggedOut', 'true')
        
        // Clear any localStorage items
        localStorage.removeItem('authToken')
        localStorage.removeItem('user')
        
        // Clear cookies by setting them to expire
        document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
        document.cookie = 'refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      }
      
      console.log('AuthProvider: Logout complete, user cleared')
      
      // Redirect to home page after logout
      if (typeof window !== 'undefined') {
        window.location.href = '/'
      }
    }
  }

  const showLogoutModal = () => {
    setShowLogoutConfirm(true)
  }

  const updateUser = async (userData: any) => {
    try {
      const response = await authApi.updateMe(userData)
      if (response.success && response.data) {
        setUser(response.data.user) 
      } else {
        throw new Error(response.message || 'Update failed')
      }
    } catch (error) {
      throw error
    }
  }

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    showLogoutModal,
    updateUser,
    refreshUser,
  }

  console.log('AuthProvider - user:', user, 'isAuthenticated:', !!user)

  return (
    <AuthContext.Provider value={value}>
      {children}
      <ConfirmationModal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={logout}
        title="Logout"
        description="Are you sure you want to logout? You'll need to sign in again to access your account."
        confirmText="Logout"
        cancelText="Stay Logged In"
        variant="default"
      />
    </AuthContext.Provider>
  )
}
