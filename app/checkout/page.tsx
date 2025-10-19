"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ShoppingBag, MapPin, Phone, User, CreditCard } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"

export default function CheckoutPage() {
  const { items, totalItems, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    deliveryNote: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()

    // Simulate order placement
    toast({
      title: "Order placed successfully!",
      description: "Your delicious meal will be delivered within 30 minutes.",
    })

    // Clear cart and redirect
    clearCart()
    setTimeout(() => {
      router.push("/")
    }, 2000)
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-md mx-auto px-4"
          >
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-bold mb-4">No Items to Checkout</h1>
            <p className="text-muted-foreground mb-8">
              Your cart is empty. Add some delicious meals before proceeding to checkout.
            </p>
            <Button onClick={() => router.push("/menu")} className="bg-accent hover:bg-accent/90">
              Browse Menu
            </Button>
          </motion.div>
        </main>
        <Footer />
      </div>
    )
  }

  const deliveryFee = 500
  const totalAmount = totalPrice + deliveryFee

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl font-bold mb-8">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Delivery Information</h2>
                    <form onSubmit={handlePlaceOrder} className="space-y-6">
                      {/* Personal Information */}
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                            <User className="h-4 w-4" />
                            Full Name
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
                            <Phone className="h-4 w-4" />
                            Phone Number
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="address" className="flex items-center gap-2 mb-2">
                            <MapPin className="h-4 w-4" />
                            Delivery Address
                          </Label>
                          <Textarea
                            id="address"
                            name="address"
                            placeholder="Enter your complete delivery address"
                            value={formData.address}
                            onChange={handleInputChange}
                            rows={3}
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="deliveryNote" className="mb-2 block">
                            Delivery Note (Optional)
                          </Label>
                          <Textarea
                            id="deliveryNote"
                            name="deliveryNote"
                            placeholder="Any special instructions for delivery?"
                            value={formData.deliveryNote}
                            onChange={handleInputChange}
                            rows={2}
                          />
                        </div>
                      </div>

                      <Separator />

                      {/* Payment Method */}
                      <div>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                          <CreditCard className="h-5 w-5" />
                          Payment Method
                        </h3>
                        <div className="p-4 bg-secondary/30 rounded-lg">
                          <p className="text-sm text-muted-foreground">Payment on delivery - Cash or POS available</p>
                        </div>
                      </div>

                      <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-lg py-6">
                        Place Order - ₦{totalAmount.toLocaleString()}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Card className="sticky top-24">
                    <CardContent className="p-6">
                      <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                      {/* Order Items */}
                      <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                        {items.map((item, index) => (
                          <div key={`${item.id}-${index}`} className="flex gap-3">
                            <div className="relative h-16 w-16 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={item.image || "/placeholder.svg"}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                              <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                              <p className="text-sm font-semibold text-accent">
                                ₦{(item.price * item.quantity).toLocaleString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <Separator className="my-4" />

                      {/* Price Breakdown */}
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                          <span className="font-semibold">₦{totalPrice.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Delivery Fee</span>
                          <span className="font-semibold">₦{deliveryFee.toLocaleString()}</span>
                        </div>

                        <Separator />

                        <div className="flex items-center justify-between text-lg">
                          <span className="font-semibold">Total</span>
                          <span className="font-bold text-accent text-2xl">₦{totalAmount.toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Delivery Info */}
                      <div className="bg-primary/5 rounded-lg p-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-primary-foreground text-xs">✓</span>
                          </div>
                          <span className="text-sm">Estimated delivery: 30 minutes</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-primary-foreground text-xs">✓</span>
                          </div>
                          <span className="text-sm">Fresh & hot guaranteed</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
