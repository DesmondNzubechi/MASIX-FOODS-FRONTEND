"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ShoppingCart, Plus, Loader2, Heart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { menuApi } from "@/lib/api/menu"
import { MenuItem } from "@/lib/types/menu"
import { useCart } from "@/lib/cart-context"
import { useFavorites } from "@/lib/favorites-context"
import { useToast } from "@/hooks/use-toast"
import { NewsletterSubscription } from "@/components/newsletter-subscription"
import how1 from "../public/how1.png";
import how2 from "../public/how2.png"
import how3 from "../public/how3.png"

export default function HomePage() {
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()
  const { toggleFavorite, isFavorite } = useFavorites()
  const { toast } = useToast()

  useEffect(() => {
    const fetchFeaturedItems = async () => {
      try { 
        setLoading(true)
        const response = await menuApi.getFeaturedMenuItems()
        if (response.status === "success" && response?.data?.data) {
          const items = Array.isArray(response.data.data) 
            ? response.data.data 
            : response.data.data.menuItems || []
          setFeaturedItems(items.slice(0, 6)) // Show only first 6 items
        }
      } catch (error) {
        console.error('Error fetching featured items:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedItems()
  }, [])

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item._id,
      name: item.name,
      price: item.price,
      image: item.images[0] || "/placeholder.svg",
    })
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart.`,
    })
  }

  const howItWorksSteps = [
    {
      number: 1,
      title: "Choose Your Meal",
      description: "Browse our menu and select from a wide variety of delicious meals prepared with fresh ingredients.",
      icon: how1,
    },
    {
      number: 2,
      title: "Place Your Order",
      description: "Add your favorite meals to cart and complete your order with our secure checkout process.",
      icon: how2,
    },
    {
      number: 3,
      title: "Fast Delivery",
      description: "Sit back and relax while we deliver your hot, fresh meal right to your doorstep.",
      icon: how3,
    },
  ]

  const whyChooseFeatures = [
    {
      icon: "/dish-gallery-1.jpg",
      title: "Fresh Ingredients",
      description: "We use only the freshest, locally-sourced ingredients",
    },
    {
      icon: "/dish-gallery-2.jpg",
      title: "Expert Chefs",
      description: "Our experienced chefs prepare every meal with passion",
    },
    {
      icon: "/dish-gallery-3.jpg",
      title: "Fast Delivery",
      description: "Get your meals delivered hot and fresh within 30 minutes",
    },
    {
      icon: "/dish-gallery-4.jpg",
      title: "Affordable Prices",
      description: "Premium quality at prices that won't break the bank",
    },
  ]

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      image: "/Ellipse 19.jpg",
      rating: 5,
      comment:
        "The food quality is exceptional! I've been ordering from Masix Foods for months now and they never disappoint. The jollof rice is absolutely delicious!",
    },
    {
      id: 2,
      name: "Michael Obi",
      image: "/Ellipse 20.jpg",
      rating: 5,
      comment:
        "Fast delivery and amazing taste. The packaging is also very professional. Highly recommend their egusi soup - it tastes just like homemade!",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-32 h-32 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-balance">
                Premium Taste
                <br />
                Maximum Satisfaction
              </h1>
              <p className="text-lg mb-8 text-primary-foreground/90 leading-relaxed">
                Experience the finest quality meals delivered fresh to your doorstep. Every dish crafted with care and
                passion.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/menu">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                    Order Now
                  </Button>
                </Link>
                <Link href="/menu">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
                  >
                    View Menu
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-full h-[400px] rounded-2xl overflow-hidden">
                <Image src="/hero.png" alt="Delicious food" fill className="object-cover w-fit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Food Mix Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                Discover Our <span className="text-accent">Signature</span> Food Mix
              </h2>
              <p className="text-muted-foreground">Handpicked meals for your delight</p>
            </div>
            <Link href="/menu">
              <Button variant="link" className="text-accent">
                View All →
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="h-8 w-8 animate-spin" />
              <span className="ml-2">Loading featured meals...</span>
            </div> 
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.map((meal) => (
                <Card key={meal._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <Link href={`/menu/${meal._id}`}>
                    <div className="relative h-48 bg-secondary group">
                      <Image src={meal.images[0] || "/placeholder.svg"} alt={meal.name} fill className="object-cover" />
                      {meal.discount && meal.discount > 0 && (
                        <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                          -{meal.discount}%
                        </div>
                      )}
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute top-2 left-2 h-8 w-8 rounded-full bg-white/90 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                        onClick={(e) => {
                          e.preventDefault()
                          const wasFavorite = isFavorite(meal._id)
                          toggleFavorite({
                            _id: meal._id,
                            name: meal.name,
                            price: meal.price,
                            images: meal.images,
                            description: meal.description,
                            category: meal.category,
                            ratings: meal.ratings,
                            numReviews: meal.numReviews,
                          })
                          toast({
                            title: wasFavorite ? "Removed from favorites" : "Added to favorites",
                            description: `${meal.name} has been ${wasFavorite ? "removed from" : "added to"} your favorites.`,
                          })
                        }}
                      >
                        <Heart className={`h-4 w-4 ${isFavorite(meal._id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </Button>
                    </div>
                  </Link>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <Link href={`/menu/${meal._id}`}>
                          <h3 className="font-semibold text-lg hover:text-accent transition-colors">{meal.name}</h3>
                        </Link>
                        <p className="text-sm text-muted-foreground">{meal.category}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-accent/10 px-2 py-1 rounded">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{meal.ratings.toFixed(1)}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Price</p>
                        {meal.discount && meal.discount > 0 ? (
                          <div className="flex items-center gap-2">
                            <p className="text-xl font-bold text-red-600">
                              ₦{(meal.price * (1 - meal.discount / 100)).toLocaleString()}
                            </p>
                            <p className="text-sm text-muted-foreground line-through">
                              ₦{meal.price.toLocaleString()}
                            </p>
                          </div>
                        ) : (
                          <p className="text-xl font-bold text-accent">₦{meal.price.toLocaleString()}</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-9 w-9 p-0 bg-transparent"
                          onClick={() => handleAddToCart(meal)}
                          disabled={!meal.availability}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-accent hover:bg-accent/90 text-white"
                          onClick={() => handleAddToCart(meal)}
                          disabled={!meal.availability}
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          {meal.availability ? 'Add' : 'Out of Stock'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-burgundy text-burgundy-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Work</h2>
            <p className="text-burgundy-foreground/80 max-w-2xl mx-auto">
              Getting your favorite meals is easy with our simple three-step process
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorksSteps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-6 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-secondary overflow-hidden">
                    <Image
                      src={step.icon || "/how.png"}
                      alt={step.title}
                      width={96}
                      height={96}
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-burgundy-foreground/80 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Masix Food Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="text-accent">Masix Food</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing you with the best dining experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative w-full h-[400px] rounded-full overflow-hidden">
                <Image
                  src="/center food.jpg"
                  alt="Delicious food plate"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {whyChooseFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-secondary transition-colors"
                >
                  <div className="w-16 h-16 mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={feature.icon || "/placeholder.svg"}
                        alt={feature.title}
                        width={48}
                        height={48}
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our <span className="text-accent">Customers</span> Say About Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                      <div className="flex gap-1 mt-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{testimonial.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-white bg-transparent"
            >
              Read More Reviews
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated with Our <span className="text-accent">Latest Offers</span>
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90">
              Subscribe to our newsletter and be the first to know about new menu items, special promotions, and exclusive deals.
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <NewsletterSubscription 
                variant="default"
                title="Join Our Newsletter"
                description="Get exclusive deals and updates delivered to your inbox."
                showNames={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                <span className="text-accent">Premium</span> Customers, Maximum{" "}
                <span className="text-accent">Satisfaction</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Join thousands of satisfied customers who trust Masix Foods for their daily meals. Experience the
                difference of premium quality food delivered with care.
              </p>
              <Link href="/menu">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                  Order Now
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="relative w-full  h-[400px] rounded-l-full overflow-hidden">
                <Image
                  src="/healthy-almond-vegetables-stew-1024x576 1.jpg"
                  alt="Premium food presentation"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
