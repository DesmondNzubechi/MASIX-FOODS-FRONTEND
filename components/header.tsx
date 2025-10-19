"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, User } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export function Header() {
  const { totalItems } = useCart()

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
          {/* </CHANGE> */}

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
