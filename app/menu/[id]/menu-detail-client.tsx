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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Star, ArrowLeft, Plus, Minus } from "lucide-react"
import { reviews } from "@/lib/menu-data"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import type { MenuItem } from "@/lib/menu-data"

export default function MenuDetailClient({ item }: { item: MenuItem }) {
  const [quantity, setQuantity] = useState(1)
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([])
  const [portionSize, setPortionSize] = useState<string>("")
  const [specialNote, setSpecialNote] = useState("")
  const [reviewName, setReviewName] = useState("")
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState("")

  const { addItem } = useCart()
  const { toast } = useToast()

  const itemReviews = reviews.filter((r) => r.menuItemId === item.id)

  const handleAddToCart = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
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

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Review submitted",
      description: "Thank you for your feedback!",
    })
    setReviewName("")
    setReviewRating(5)
    setReviewComment("")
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
              {/* Image Gallery */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative h-96 lg:h-[500px] w-full rounded-xl overflow-hidden">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>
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
                            i < Math.floor(item.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="font-semibold">{item.rating}</span>
                    </div>
                    <span className="text-muted-foreground">({item.reviewCount} reviews)</span>
                  </div>
                  <p className="text-3xl font-bold text-accent mb-4">₦{item.price.toLocaleString()}</p>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>

                {/* Portion Size */}
                {item.portionSizes && item.portionSizes.length > 0 && (
                  <div>
                    <Label className="text-base font-semibold mb-3 block">Portion Size</Label>
                    <RadioGroup value={portionSize} onValueChange={setPortionSize}>
                      <div className="flex flex-wrap gap-3">
                        {item.portionSizes.map((size) => (
                          <div key={size} className="flex items-center">
                            <RadioGroupItem value={size} id={size} className="peer sr-only" />
                            <Label
                              htmlFor={size}
                              className="flex items-center justify-center px-6 py-2 rounded-lg border-2 cursor-pointer peer-data-[state=checked]:border-accent peer-data-[state=checked]:bg-accent/10 hover:border-accent/50 transition-colors"
                            >
                              {size}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                )}

                {/* Add-ons */}
                {item.addOns && item.addOns.length > 0 && (
                  <div>
                    <Label className="text-base font-semibold mb-3 block">Add-ons</Label>
                    <div className="space-y-3">
                      {item.addOns.map((addOn) => (
                        <div key={addOn} className="flex items-center space-x-2">
                          <Checkbox
                            id={addOn}
                            checked={selectedAddOns.includes(addOn)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedAddOns([...selectedAddOns, addOn])
                              } else {
                                setSelectedAddOns(selectedAddOns.filter((a) => a !== addOn))
                              }
                            }}
                          />
                          <Label htmlFor={addOn} className="cursor-pointer">
                            {addOn}
                          </Label>
                        </div>
                      ))}
                    </div>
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
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button onClick={handleAddToCart} className="flex-1 bg-accent hover:bg-accent/90 text-lg py-6">
                    Add to Cart - ₦{(item.price * quantity).toLocaleString()}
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

              {/* Review Summary */}
              <div className="mb-8 p-6 bg-card rounded-xl">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-accent mb-2">{item.rating}</div>
                    <div className="flex items-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(item.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground">{item.reviewCount} reviews</div>
                  </div>
                </div>
              </div>

              {/* Review List */}
              <div className="space-y-6 mb-12">
                {itemReviews.map((review, index) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="relative h-12 w-12 rounded-full overflow-hidden flex-shrink-0">
                            <Image
                              src={review.userAvatar || "/placeholder.svg"}
                              alt={review.userName}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{review.userName}</h4>
                              <span className="text-sm text-muted-foreground">
                                {new Date(review.date).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 mb-3">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Write a Review Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-6">Write a Review</h3>
                    <form onSubmit={handleSubmitReview} className="space-y-4">
                      <div>
                        <Label htmlFor="review-name">Your Name</Label>
                        <input
                          id="review-name"
                          type="text"
                          value={reviewName}
                          onChange={(e) => setReviewName(e.target.value)}
                          className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                          required
                        />
                      </div>
                      <div>
                        <Label className="mb-3 block">Rating</Label>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <button
                              key={rating}
                              type="button"
                              onClick={() => setReviewRating(rating)}
                              className="focus:outline-none"
                            >
                              <Star
                                className={`h-8 w-8 cursor-pointer transition-colors ${
                                  rating <= reviewRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="review-comment">Your Review</Label>
                        <Textarea
                          id="review-comment"
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          rows={4}
                          className="mt-2"
                          required
                        />
                      </div>
                      <Button type="submit" className="bg-accent hover:bg-accent/90">
                        Submit Review
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
