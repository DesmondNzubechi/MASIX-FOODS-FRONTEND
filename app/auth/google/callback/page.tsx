"use client"

import { useEffect, useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { authApi } from "@/lib/api/auth"
import { useAuth } from "@/lib/auth-context"

function GoogleCallbackForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { refreshUser } = useAuth()
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [message, setMessage] = useState("")

  useEffect(() => {
    const handleGoogleCallback = async () => {
      try {
        const error = searchParams.get("error")

        if (error) {
          setStatus("error")
          setMessage("Google authentication failed. Please try again.")
          setTimeout(() => {
            router.push("/auth/login")
          }, 3000)
          return
        }

        // After Google OAuth redirect, backend sets cookies automatically
        // We need to fetch user data which will also store the token if returned
        try {
          const response = await authApi.fetchMe()
          
          if (response.success && response.data?.user) {
            setStatus("success")
            setMessage("Google authentication successful! Redirecting to dashboard...")
            
            // Refresh user state in context
            await refreshUser()
            
            setTimeout(() => {
              router.push("/dashboard")
            }, 2000)
          } else {
            setStatus("error")
            setMessage("Failed to retrieve user information after authentication.")
            setTimeout(() => {
              router.push("/auth/login")
            }, 3000)
          }
        } catch (fetchError) {
          console.error("Failed to fetch user after Google auth:", fetchError)
          setStatus("error")
          setMessage("Authentication completed but failed to retrieve user information.")
          setTimeout(() => {
            router.push("/auth/login")
          }, 3000)
        }
      } catch (error) {
        console.error("Google callback error:", error)
        setStatus("error")
        setMessage("An error occurred during Google authentication.")
        setTimeout(() => {
          router.push("/auth/login")
        }, 3000)
      }
    }

    handleGoogleCallback()
  }, [router, searchParams, refreshUser])

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-lg">
          <CardHeader className="space-y-1 text-center">
            {status === "loading" && (
              <>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                </div>
                <CardTitle className="text-2xl font-bold">Authenticating...</CardTitle>
                <CardDescription>
                  Please wait while we complete your Google authentication
                </CardDescription>
              </>
            )}
            
            {status === "success" && (
              <>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <CardTitle className="text-2xl font-bold text-green-600">Success!</CardTitle>
                <CardDescription>
                  {message}
                </CardDescription>
              </>
            )}
            
            {status === "error" && (
              <>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <CardTitle className="text-2xl font-bold text-red-600">Authentication Failed</CardTitle>
                <CardDescription>
                  {message}
                </CardDescription>
              </>
            )}
          </CardHeader>
        </Card>
      </motion.div>
    </div>
  )
}

export default function GoogleCallbackPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GoogleCallbackForm />
    </Suspense>
  )
}
