"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Star, ArrowLeft, Plus, Minus, Heart, ChevronLeft, ChevronRight } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useFavorites } from "@/lib/favorites-context"
import { useToast } from "@/hooks/use-toast"
import { ReviewSection } from "@/components/review-section"
import type { MenuItem } from "@/lib/types/menu"

export default function MenuDetailClient({ item }: { item: MenuItem }) {
  const [quantity, setQuantity] = useState(1)
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([])
  const [portionSize, setPortionSize] = useState<string>("")
  const [specialNote, setSpecialNote] = useState("")
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const { addItem } = useCart()
  const { toggleFavorite, isFavorite } = useFavorites()
  const { toast } = useToast()
  
  const images = item.images || []
  
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleAddToCart = () => {
    addItem({
      id: item._id,
      name: item.name,
      price: item.price,
      image: item.images[0] || "/placeholder.svg",
      quantity,
      addOns: selectedAddOns.length > 0 ? selectedAddOns : undefined,
      portionSize: portionSize || undefined,
      specialNote: specialNote || undefined,
    })
    toast({
      title: "Added to cart",
      description: `${quantity}x ${item.name} has been added to your cart.`,
    })
  }


  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Back Button */}
        <div className="container mx-auto px-4 py-6">
          <Link href="/menu">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Menu
            </Button>
          </Link>
        </div>

        {/* Product Details */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Image Gallery with Carousel */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative h-96 lg:h-[500px] w-full rounded-xl overflow-hidden group">
                  <Image 
                    src={images[currentImageIndex] || "/placeholder.svg"} 
                    alt={`${item.name} - Image ${currentImageIndex + 1}`} 
                    fill 
                    className="object-cover transition-opacity duration-300" 
                  />
                  
                  {/* Favorite Button */}
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-4 right-4 h-12 w-12 rounded-full bg-white/90 hover:bg-white transition-all z-10"
                    onClick={(e) => {
                      e.preventDefault()
                      const wasFavorite = isFavorite(item._id)
                      toggleFavorite({
                        _id: item._id,
                        name: item.name,
                        price: item.price,
                        images: item.images,
                        description: item.description,
                        category: item.category,
                        ratings: item.ratings,
                        numReviews: item.numReviews,
                      })
                      toast({
                        title: wasFavorite ? "Removed from favorites" : "Added to favorites",
                        description: `${item.name} has been ${wasFavorite ? "removed from" : "added to"} your favorites.`,
                      })
                    }}
                  >
                    <Heart className={`h-6 w-6 ${isFavorite(item._id) ? 'fill-red-500 text-red-500' : ''}`} />
                  </Button>
                  
                  {/* Carousel Navigation */}
                  {images.length > 1 && (
                    <>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/90 hover:bg-white transition-all z-10"
                        onClick={prevImage}
                      >
                        <ChevronLeft className="h-6 w-6" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/90 hover:bg-white transition-all z-10"
                        onClick={nextImage}
                      >
                        <ChevronRight className="h-6 w-6" />
                      </Button>
                      
                      {/* Image Indicators */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                        {images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`h-2 rounded-full transition-all ${
                              index === currentImageIndex 
                                ? 'w-8 bg-white' 
                                : 'w-2 bg-white/50 hover:bg-white/75'
                            }`}
                          />
                        ))}
                      </div>
                      
                      {/* Image Counter */}
                      <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm z-10">
                        {currentImageIndex + 1} / {images.length}
                      </div>
                    </>
                  )}
                </div>
                
                {/* Thumbnail Gallery */}
                {images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2 mt-4">
                    {images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all ${
                          index === currentImageIndex 
                            ? 'border-accent ring-2 ring-accent/20' 
                            : 'border-transparent hover:border-gray-300'
                        }`}
                      >
                        <Image 
                          src={image} 
                          alt={`${item.name} thumbnail ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                </div>
                )}
              </motion.div>

              {/* Product Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-4xl font-bold mb-4">{item.name}</h1>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(item.ratings) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="font-semibold">{item.ratings.toFixed(1)}</span>
                    </div>
                    <span className="text-muted-foreground">({item.numReviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    {item.discount && item.discount > 0 ? (
                      <>
                        <p className="text-3xl font-bold text-red-600">₦{(item.price * (1 - item.discount / 100)).toLocaleString()}</p>
                        <p className="text-xl text-muted-foreground line-through">₦{item.price.toLocaleString()}</p>
                        <span className="bg-red-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                          -{item.discount}% OFF
                        </span>
                      </>
                    ) : (
                      <p className="text-3xl font-bold text-accent">₦{item.price.toLocaleString()}</p>
                    )}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>

                {/* Availability Status */}
                {!item.availability && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-600 font-semibold">Currently Out of Stock</p>
                    <p className="text-red-500 text-sm">This item is temporarily unavailable.</p>
                  </div>
                )}

                {/* Special Note */}
                <div>
                  <Label htmlFor="special-note" className="text-base font-semibold mb-3 block">
                    Special Instructions (Optional)
                  </Label>
                  <Textarea
                    id="special-note"
                    placeholder="Any special requests or dietary requirements?"
                    value={specialNote}
                    onChange={(e) => setSpecialNote(e.target.value)}
                    rows={3}
                  />
                </div>

                {/* Quantity and Add to Cart */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 border rounded-lg p-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1 || !item.availability}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => setQuantity(quantity + 1)}
                      disabled={!item.availability}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button 
                    onClick={handleAddToCart} 
                    className="flex-1 bg-accent hover:bg-accent/90 text-lg py-6"
                    disabled={!item.availability}
                  >
                    {item.availability ? (
                      <>
                        Add to Cart - ₦{((item.discount && item.discount > 0 
                          ? item.price * (1 - item.discount / 100) 
                          : item.price) * quantity).toLocaleString()}
                      </>
                    ) : (
                      'Out of Stock'
                    )}
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-8">Customer Reviews</h2>
              <ReviewSection menuItemId={item._id} menuItemName={item.name} />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
