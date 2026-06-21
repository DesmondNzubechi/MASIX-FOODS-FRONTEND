"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authApi } from '@/lib/api/auth'
import { User } from './types/auth'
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
      // Check if user was explicitly logged out
      if (typeof window !== 'undefined') {
        const wasLoggedOut = localStorage.getItem('wasLoggedOut')
        if (wasLoggedOut === 'true') {
          localStorage.removeItem('wasLoggedOut')
          setUser(null)
          return
        }
      }
      
      // Fetch user data - backend will authenticate via cookies or Authorization header
      // The token is automatically included in the request via getAuthHeaders()
      try {
        const response = await authApi.fetchMe()
        
        if (response.success && response.data) {
          setUser(response.data.user)
        } else {
          setUser(null)
        }
      } catch (apiError) {
        console.error('AuthProvider: API call failed:', apiError)
        // If unauthorized, clear user state
        if (apiError instanceof Error) {
          if (apiError.message.includes('401') || apiError.message.includes('Unauthorized')) {
            setUser(null)
          } else {
            // For other errors, still clear user to be safe
            setUser(null)
          }
        } else {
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
      setIsLoading(true)
      
      try {
        await refreshUser()
      } catch (error) {
        console.error('AuthProvider: Initialization error:', error)
      } finally {
        setIsLoading(false)
        setIsInitialized(true)
      }
    }

    // Only initialize once
    if (!isInitialized) {
      initializeAuth()
    }

    // Listen for storage changes (e.g., token updated in another tab)
    const handleStorageChange = (e: StorageEvent) => {
      // If token is updated in another tab, refresh user data
      if (e.key === 'authToken') {
        refreshUser()
      }
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageChange)
      
      return () => {
        window.removeEventListener('storage', handleStorageChange)
      }
    }
  }, [isInitialized])

  const login = async (email: string, password: string) => {
    try {
      const response = await authApi.login({ email, password })
      if (response.success && response.data) {
        // Token is automatically stored in authApi.login()
        // Update user state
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
      await authApi.logout()
      // Token is automatically cleared in authApi.logout()
    } catch (error) {
      console.error('Logout error:', error)
      // Even if API call fails, we should still clear local state
    } finally {
      // Clear user state immediately
      setUser(null)
      setShowLogoutConfirm(false)
      
      // Clear any stored data
      if (typeof window !== 'undefined') {
        // Set flag to prevent re-authentication
        localStorage.setItem('wasLoggedOut', 'true')
        
        // Clear any localStorage items (token is already cleared by authApi.logout())
        localStorage.removeItem('user')
      }
      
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
