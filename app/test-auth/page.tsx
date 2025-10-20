"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { authApi } from "@/lib/api/auth"
import { useAuth } from "@/lib/auth-context"

export default function TestAuthPage() {
  const { user, isAuthenticated } = useAuth()
  const [testEmail, setTestEmail] = useState("testuser@example.com")
  const [testPassword, setTestPassword] = useState("password123")
  const [result, setResult] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const testLogin = async () => {
    setIsLoading(true)
    setResult("")
    
    try {
      const response = await authApi.login({ email: testEmail, password: testPassword })
      setResult(`Login Response: ${JSON.stringify(response, null, 2)}`)
    } catch (error) {
      setResult(`Login Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsLoading(false)
    }
  }

  const testRegister = async () => {
    setIsLoading(true)
    setResult("")
    
    try {
      const response = await authApi.register({
        fullName: "Test User",
        email: "testuser2@example.com",
        password: "password123",
        confirmPassword: "password123",
        phoneNumber: "1234567890"
      })
      setResult(`Register Response: ${JSON.stringify(response, null, 2)}`)
    } catch (error) {
      setResult(`Register Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-2xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Authentication Test Page</CardTitle>
            <CardDescription>Test the authentication system</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-md">
              <h3 className="font-semibold">Current Auth State:</h3>
              <p>Is Authenticated: {isAuthenticated ? 'Yes' : 'No'}</p>
              <p>User: {user ? JSON.stringify(user, null, 2) : 'None'}</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Test Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  placeholder="Enter test email"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Test Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={testPassword}
                  onChange={(e) => setTestPassword(e.target.value)}
                  placeholder="Enter test password"
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={testLogin} disabled={isLoading}>
                  {isLoading ? "Testing..." : "Test Login"}
                </Button>
                <Button onClick={testRegister} disabled={isLoading} variant="outline">
                  {isLoading ? "Testing..." : "Test Register"}
                </Button>
              </div>
            </div>

            {result && (
              <div className="p-4 bg-gray-100 rounded-md">
                <pre className="text-sm whitespace-pre-wrap">{result}</pre>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
