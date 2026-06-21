"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ShoppingCart, User, LogOut, Settings, Shield, Menu, X, Phone, Mail, MapPin } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import logo from "../public/logo.png"
import Image from "next/image"
import { cn } from "@/lib/utils"

export function Header() {
  const { totalItems } = useCart()
  const { user, isAuthenticated, showLogoutModal } = useAuth()
  const pathname = usePathname()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false)
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setShowMobileMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image alt="logo" src={logo} className="h-10 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className={cn("text-sm font-medium hover:text-accent transition-colors", pathname === "/" && "text-accent font-semibold")}>
              Home
            </Link>
            <Link href="/menu" className={cn("text-sm font-medium hover:text-accent transition-colors", pathname === "/menu" && "text-accent font-semibold")}>
              Shop
            </Link>
            <Link href="/how-it-works" className={cn("text-sm font-medium hover:text-accent transition-colors", pathname === "/how-it-works" && "text-accent font-semibold")}>
              How It Works
            </Link>
            <Link href="/about" className={cn("text-sm font-medium hover:text-accent transition-colors", pathname === "/about" && "text-accent font-semibold")}>
              About Us
            </Link>
            <Link href="/contact" className={cn("text-sm font-medium hover:text-accent transition-colors", pathname === "/contact" && "text-accent font-semibold")}>
              Contact
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <User className="h-4 w-4" />
                    Login
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-accent text-accent hover:bg-accent hover:text-white bg-transparent"
                  >
                    Sign Up
                  </Button>
                </Link>
              </>
            ) : (
              <div className="relative" ref={menuRef}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 max-w-[120px]"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                >
                  <User className="h-4 w-4" />
                  <span className="truncate">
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
            <Link href="/menu">
              <Button className="bg-accent hover:bg-accent/90 text-white">Shop Now</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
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
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setShowMobileMenu(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu Sidebar */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-80 max-w-[85vw] bg-background border-l shadow-xl z-50 lg:hidden"
            ref={mobileMenuRef}
          >
            <div className="flex flex-col h-full">
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-lg font-semibold">Menu</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowMobileMenu(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Mobile Menu Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {/* Mobile Navigation Links */}
                <nav className="space-y-2 mb-6">
                  <Link
                    href="/"
                    className={cn("block px-4 py-3 text-sm font-medium rounded-lg transition-colors", pathname === "/" ? "bg-accent/20 text-accent font-semibold" : "hover:bg-accent/10")}
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Home
                  </Link>
                  <Link
                    href="/menu"
                    className={cn("block px-4 py-3 text-sm font-medium rounded-lg transition-colors", pathname === "/menu" ? "bg-accent/20 text-accent font-semibold" : "hover:bg-accent/10")}
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Shop
                  </Link>
                  <Link
                    href="/how-it-works"
                    className={cn("block px-4 py-3 text-sm font-medium rounded-lg transition-colors", pathname === "/how-it-works" ? "bg-accent/20 text-accent font-semibold" : "hover:bg-accent/10")}
                    onClick={() => setShowMobileMenu(false)}
                  >
                    How It Works
                  </Link>
                  <Link
                    href="/about"
                    className={cn("block px-4 py-3 text-sm font-medium rounded-lg transition-colors", pathname === "/about" ? "bg-accent/20 text-accent font-semibold" : "hover:bg-accent/10")}
                    onClick={() => setShowMobileMenu(false)}
                  >
                    About Us
                  </Link>
                  <Link
                    href="/contact"
                    className={cn("block px-4 py-3 text-sm font-medium rounded-lg transition-colors", pathname === "/contact" ? "bg-accent/20 text-accent font-semibold" : "hover:bg-accent/10")}
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Contact
                  </Link>
                </nav>

                {/* Mobile Contact Info */}
                <div className="border-t pt-4 mb-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>+2349161001777</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span>hello@masixfoods.com</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>Road 25, House Q107B, Victoria Garden City, Lekki, Lagos, Nigeria.</span>
                    </div>
                  </div>
                </div>

                {/* Mobile Auth Section */}
                {!isAuthenticated ? (
                  <div className="space-y-3">
                    <Link href="/auth/login" onClick={() => setShowMobileMenu(false)}>
                      <Button variant="outline" className="w-full mb-2  gap-2">
                        <User className="h-4 w-4" />
                        Login
                      </Button>
                    </Link>
                    <Link href="/auth/signup" onClick={() => setShowMobileMenu(false)}>
                      <Button className="w-full bg-accent hover:bg-accent/90 text-white">
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* User Info */}
                    <div className="px-4 py-3 bg-accent/10 rounded-lg">
                      <p className="text-sm font-medium">{user?.fullName}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                      {user?.role === 'admin' && (
                        <p className="text-xs text-yellow-600 font-medium">Admin</p>
                      )}
                    </div>

                    {/* User Actions */}
                    <div className="space-y-2">
                      <Link href="/dashboard" onClick={() => setShowMobileMenu(false)}>
                        <Button variant="outline" className="w-full justify-start gap-2">
                          <Settings className="h-4 w-4" />
                          User Dashboard
                        </Button>
                      </Link>

                      {user?.role === 'admin' && (
                        <Link href="/admin" onClick={() => setShowMobileMenu(false)}>
                          <Button variant="outline" className="w-full justify-start gap-2">
                            <Shield className="h-4 w-4" />
                            Admin Dashboard
                          </Button>
                        </Link>
                      )}

                      <Button
                        variant="outline"
                        className="w-full justify-start gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => {
                          showLogoutModal()
                          setShowMobileMenu(false)
                        }}
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Order Button - Fixed at bottom */}
              <div className="p-4 border-t">
                <Link href="/menu" onClick={() => setShowMobileMenu(false)}>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-white text-lg py-3">
                    Shop Now
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Header
