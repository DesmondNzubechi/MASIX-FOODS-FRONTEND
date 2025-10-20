"use client"

import { useAuth } from "@/lib/auth-context"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DebugAuthPage() {
  const { user, isAuthenticated, isLoading, login } = useAuth()
  const [testEmail, setTestEmail] = useState("testuser3@example.com")
  const [testPassword, setTestPassword] = useState("password123")

  const handleTestLogin = async () => {
    try {
      console.log('Testing login...')
      await login(testEmail, testPassword)
      console.log('Login completed')
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-2xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Authentication Debug Page</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-md">
              <h3 className="font-semibold">Current Auth State:</h3>
              <p>Is Loading: {isLoading ? 'Yes' : 'No'}</p>
              <p>Is Authenticated: {isAuthenticated ? 'Yes' : 'No'}</p>
              <p>User: {user ? JSON.stringify(user, null, 2) : 'None'}</p>
              <p>Token in localStorage: {typeof window !== 'undefined' ? localStorage.getItem('authToken') ? 'Yes' : 'No' : 'N/A'}</p>
            </div>

            <div className="space-y-2">
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                placeholder="Test Email"
                className="w-full p-2 border rounded"
              />
              <input
                type="password"
                value={testPassword}
                onChange={(e) => setTestPassword(e.target.value)}
                placeholder="Test Password"
                className="w-full p-2 border rounded"
              />
              <Button onClick={handleTestLogin}>
                Test Login
              </Button>
              
              <Button 
                onClick={() => {
                  localStorage.setItem('authToken', 'test-token')
                  window.location.reload()
                }}
                variant="outline"
              >
                Set Test Token
              </Button>
              
              <Button 
                onClick={() => {
                  localStorage.removeItem('authToken')
                  window.location.reload()
                }}
                variant="outline"
              >
                Clear Token
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
