"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, User, LogOut, Settings, Shield } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"

export function Header() {
  const { totalItems } = useCart()
  const { user, isAuthenticated, showLogoutModal } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  console.log('Header render - isAuthenticated:', isAuthenticated, 'user:', user)

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="font-bold text-xl">
              Masix <span className="text-accent">Foods</span>
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-accent transition-colors">
            Home
          </Link>
          <Link href="/menu" className="text-sm font-medium hover:text-accent transition-colors">
            Menu
          </Link>
          <Link href="/how-it-works" className="text-sm font-medium hover:text-accent transition-colors">
            How It Works
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-accent transition-colors">
            About Us
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:text-accent transition-colors">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          {!isAuthenticated ? (
            <>
              {/* Login and Signup buttons for unauthenticated users */}
              <Link href="/auth/login" className="hidden sm:block">
                <Button variant="ghost" size="sm" className="gap-2">
                  <User className="h-4 w-4" />
                  Login
                </Button>
              </Link>
              <Link href="/auth/signup" className="hidden sm:block">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-accent text-accent hover:bg-accent hover:text-white bg-transparent"
                >
                  Sign Up
                </Button>
              </Link>
              {/* Mobile login button */}
              <Link href="/auth/login" className="sm:hidden">
                <Button variant="ghost" size="icon">
                  <User className="h-4 w-4" />
                </Button>
              </Link>
            </>
          ) : (
            <>
              {/* User menu for authenticated users */}
              <div className="relative" ref={menuRef}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 max-w-[120px]"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline truncate">
                    {user?.fullName || 'User'}
                  </span>
                  {user?.role === 'admin' && (
                    <Shield className="h-3 w-3 text-yellow-500" />
                  )}
                </Button>

                {/* User dropdown menu */}
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 top-full mt-2 w-56 bg-white border rounded-md shadow-lg z-50"
                    >
                      <Card className="border-0 shadow-lg">
                        <CardContent className="p-2">
                          <div className="space-y-1">
                            {/* User info */}
                            <div className="px-3 py-2 border-b">
                              <p className="text-sm font-medium">{user?.fullName}</p>
                              <p className="text-xs text-gray-500">{user?.email}</p>
                              {user?.role === 'admin' && (
                                <p className="text-xs text-yellow-600 font-medium">Admin</p>
                              )}
                            </div>

                            {/* Dashboard links */}
                            <Link href="/dashboard" onClick={() => setShowUserMenu(false)}>
                              <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                                <Settings className="h-4 w-4" />
                                User Dashboard
                              </Button>
                            </Link>

                            {/* Admin dashboard link */}
                            {user?.role === 'admin' && (
                              <Link href="/admin" onClick={() => setShowUserMenu(false)}>
                                <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                                  <Shield className="h-4 w-4" />
                                  Admin Dashboard
                                </Button>
                              </Link>
                            )}

                            {/* Logout button */}
                            <Button
                              variant="ghost"
                              size="sm"
                              className="w-full justify-start gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => {
                                showLogoutModal()
                                setShowUserMenu(false)
                              }}
                            >
                              <LogOut className="h-4 w-4" />
                              Logout
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}

          <Link href="/cart" className="relative">
            <Button variant="outline" size="icon" className="relative bg-transparent">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
          <Button className="bg-accent hover:bg-accent/90 text-white">Order Now</Button>
        </div>
      </div>
    </header>
  )
}

export default Header
