"use client"

import { useEffect, useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function TestRefreshPage() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const [localStorageToken, setLocalStorageToken] = useState<string | null>(null)
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    // Get token from localStorage
    const token = localStorage.getItem('authToken')
    setLocalStorageToken(token)
    
    // Listen for storage changes
    const handleStorageChange = () => {
      const newToken = localStorage.getItem('authToken')
      setLocalStorageToken(newToken)
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const getCookieInfo = () => {
    if (typeof window === 'undefined') {
      return {
        totalCookies: 0,
        cookieNames: [],
        hasAuthCookies: false
      }
    }
    
    const cookies = document.cookie
    const cookieArray = cookies.split(';').map(cookie => cookie.trim())
    
    return {
      totalCookies: cookieArray.length,
      cookieNames: cookieArray.map(cookie => cookie.split('=')[0]).filter(Boolean),
      hasAuthCookies: cookieArray.some(cookie => 
        cookie.toLowerCase().includes('token') || 
        cookie.toLowerCase().includes('jwt') || 
        cookie.toLowerCase().includes('auth')
      )
    }
  }

  const cookieInfo = getCookieInfo()

  const handleRefresh = () => {
    setRefreshCount(prev => prev + 1)
    window.location.reload()
  }

  const handleClearToken = () => {
    localStorage.removeItem('authToken')
    setLocalStorageToken(null)
  }

  const handleSetTestToken = () => {
    const testToken = 'test-token-123'
    localStorage.setItem('authToken', testToken)
    setLocalStorageToken(testToken)
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Authentication Refresh Test</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Authentication State */}
        <Card>
          <CardHeader>
            <CardTitle>Authentication State</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <strong>Loading:</strong> {isLoading ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>Is Authenticated:</strong> {isAuthenticated ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>User:</strong> {user ? JSON.stringify(user, null, 2) : 'null'}
            </div>
          </CardContent>
        </Card>

        {/* LocalStorage State */}
        <Card>
          <CardHeader>
            <CardTitle>LocalStorage State</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <strong>Token in localStorage:</strong> {localStorageToken ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>Token Value:</strong> {localStorageToken || 'null'}
            </div>
            <div>
              <strong>Refresh Count:</strong> {refreshCount}
            </div>
          </CardContent>
        </Card>

        {/* Cookie State */}
        <Card>
          <CardHeader>
            <CardTitle>Cookie State</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <strong>Total Cookies:</strong> {cookieInfo.totalCookies}
            </div>
            <div>
              <strong>Cookie Names:</strong> {cookieInfo.cookieNames.join(', ') || 'None'}
            </div>
            <div>
              <strong>Has Auth Cookies:</strong> {cookieInfo.hasAuthCookies ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>All Cookies:</strong> 
              <pre className="text-xs bg-gray-100 p-2 rounded mt-1 overflow-auto">
                {typeof window !== 'undefined' ? document.cookie || 'No cookies' : 'N/A'}
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Test Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4 flex-wrap">
            <Button onClick={handleRefresh}>
              Refresh Page
            </Button>
            <Button onClick={handleClearToken} variant="destructive">
              Clear Token
            </Button>
            <Button onClick={handleSetTestToken} variant="outline">
              Set Test Token
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Use these buttons to test the authentication state persistence across page refreshes.
          </p>
        </CardContent>
      </Card>

      {/* Debug Info */}
      <Card>
        <CardHeader>
          <CardTitle>Debug Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div><strong>Current Time:</strong> {new Date().toLocaleString()}</div>
            <div><strong>Page URL:</strong> {typeof window !== 'undefined' ? window.location.href : 'N/A'}</div>
            <div><strong>User Agent:</strong> {typeof window !== 'undefined' ? window.navigator.userAgent : 'N/A'}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
