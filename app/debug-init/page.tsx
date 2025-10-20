"use client"

import { useEffect, useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { authApi } from '@/lib/api/auth'

export default function DebugInitPage() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const [manualFetchResult, setManualFetchResult] = useState<any>(null)
  const [manualFetchError, setManualFetchError] = useState<string | null>(null)
  const [isManualLoading, setIsManualLoading] = useState(false)

  const handleManualFetch = async () => {
    setIsManualLoading(true)
    setManualFetchError(null)
    setManualFetchResult(null)
    
    try {
      console.log('Manual fetch: Starting...')
      const result = await authApi.fetchMe()
      console.log('Manual fetch: Result:', result)
      setManualFetchResult(result)
    } catch (error) {
      console.error('Manual fetch: Error:', error)
      setManualFetchError(error instanceof Error ? error.message : 'Unknown error')
    } finally {
      setIsManualLoading(false)
    }
  }

  useEffect(() => {
    console.log('DebugInitPage: Component mounted')
    console.log('DebugInitPage: Current auth state:', { user, isAuthenticated, isLoading })
  }, [user, isAuthenticated, isLoading])

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Debug Initialization</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Auth Context State */}
        <div className="bg-white p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Auth Context State</h2>
          <div className="space-y-2">
            <div><strong>Loading:</strong> {isLoading ? 'Yes' : 'No'}</div>
            <div><strong>Is Authenticated:</strong> {isAuthenticated ? 'Yes' : 'No'}</div>
            <div><strong>User:</strong> {user ? JSON.stringify(user, null, 2) : 'null'}</div>
          </div>
        </div>

        {/* Manual API Test */}
        <div className="bg-white p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Manual API Test</h2>
          <button 
            onClick={handleManualFetch}
            disabled={isManualLoading}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {isManualLoading ? 'Testing...' : 'Test fetchMe API'}
          </button>
          
          {manualFetchResult && (
            <div className="mt-4">
              <h3 className="font-semibold">Result:</h3>
              <pre className="bg-gray-100 p-2 rounded text-sm overflow-auto">
                {JSON.stringify(manualFetchResult, null, 2)}
              </pre>
            </div>
          )}
          
          {manualFetchError && (
            <div className="mt-4">
              <h3 className="font-semibold text-red-600">Error:</h3>
              <p className="text-red-600">{manualFetchError}</p>
            </div>
          )}
        </div>

        {/* Environment Info */}
        <div className="bg-white p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Environment Info</h2>
          <div className="space-y-2 text-sm">
            <div><strong>Window:</strong> {typeof window !== 'undefined' ? 'Available' : 'Not Available'}</div>
            <div><strong>Document:</strong> {typeof document !== 'undefined' ? 'Available' : 'Not Available'}</div>
            <div><strong>Cookies:</strong> {typeof window !== 'undefined' ? document.cookie || 'None' : 'N/A'}</div>
            <div><strong>LocalStorage Token:</strong> {typeof window !== 'undefined' ? localStorage.getItem('authToken') || 'None' : 'N/A'}</div>
          </div>
        </div>

        {/* Console Logs */}
        <div className="bg-white p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Instructions</h2>
          <div className="space-y-2 text-sm">
            <p>1. Open browser DevTools (F12)</p>
            <p>2. Go to Console tab</p>
            <p>3. Refresh this page</p>
            <p>4. Look for "AuthProvider:" logs</p>
            <p>5. Click "Test fetchMe API" button</p>
            <p>6. Check console for API call logs</p>
          </div>
        </div>
      </div>
    </div>
  )
}
