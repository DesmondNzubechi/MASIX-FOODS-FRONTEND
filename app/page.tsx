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
      title: "Choose Your Soup Mix",
      description: "Browse our premium instant soup mixes—Egusi, Bitter Leaf, and Banga—and add your favorites to cart.",
      icon: how1,
    },
    {
      number: 2,
      title: "Add Your Ingredients",
      description: "At home, simply add palm oil, water, and your preferred protein to the mix for an authentic Nigerian soup.",
      icon: how2,
    },
    {
      number: 3,
      title: "Enjoy in Minutes",
      description: "Stir, simmer, and serve a rich, homemade-style soup that pairs perfectly with fufu, pounded yam, or rice.",
      icon: how3,
    },
  ]

  const whyChooseFeatures = [
    {
      icon: "/dish-gallery-1.jpg",
      title: "Natural Ingredients",
      description: "Crafted with premium, natural ingredients for authentic West African taste",
    },
    {
      icon: "/dish-gallery-2.jpg",
      title: "No Preservatives",
      description: "Clean, honest recipes with no added preservatives—just pure flavor",
    },
    {
      icon: "/dish-gallery-3.jpg",
      title: "Ready in Minutes",
      description: "Enjoy traditional Nigerian soups without hours of prep or complex cooking",
    },
    {
      icon: "/dish-gallery-4.jpg",
      title: "Cultural Heritage",
      description: "Reconnect with home or discover African cuisine through iconic, authentic flavors",
    },
  ]

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      image: "/Ellipse 19.jpg",
      rating: 5,
      comment:
        "The Egusi mix is incredible—rich, nutty, and tastes just like the soup my grandmother used to make. So convenient for busy weeknights!",
    },
    {
      id: 2,
      name: "Michael Obi",
      image: "/Ellipse 20.jpg",
      rating: 5,
      comment:
        "Premium packaging and amazing taste. I added my own stockfish and palm oil, and the Banga came out perfectly. Highly recommend MASIX!",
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
                Authentic Nigerian
                <br />
                Soup Mixes
              </h1>
              <p className="text-lg mb-8 text-primary-foreground/90 leading-relaxed">
                Bring bold, authentic West African flavor to your kitchen—without the time or hassle. Just add palm oil,
                your preferred protein, and water to enjoy rich, traditional soups in minutes.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/menu">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                    Shop Now
                  </Button>
                </Link>
                <Link href="/how-it-works">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
                  >
                    How It Works
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-full h-[400px] rounded-2xl overflow-hidden">
                <Image src="/masix-egusi.jpeg" alt="MASIX Egusi Instant Soup Mix" fill className="object-cover w-fit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Soup Mixes Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                Our <span className="text-accent">Signature</span> Soup Mixes
              </h2>
              <p className="text-muted-foreground">Three iconic soups. One unforgettable experience. Ready in minutes.</p>
            </div>
            <Link href="/menu">
              <Button variant="link" className="text-accent">
                View All Products →
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="h-8 w-8 animate-spin" />
              <span className="ml-2">Loading products...</span>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-burgundy-foreground/80 max-w-2xl mx-auto">
              From pack to pot in minutes—enjoying authentic Nigerian soup at home has never been easier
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

      {/* Why Choose MASIX Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="text-accent">MASIX</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Premium flavor, culture, and convenience—brought together in every pack
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative w-full h-[400px] rounded-full overflow-hidden">
                <Image
                  src="/center food.jpg"
                  alt="Authentic Nigerian soup prepared at home"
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
              What Our <span className="text-accent">Customers</span> Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real stories from people who bring authentic West African flavor into their kitchens with MASIX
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
              Stay Updated with <span className="text-accent">MASIX</span>
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90">
              Subscribe to our newsletter for new product launches, recipe inspiration, and exclusive offers on our soup mixes.
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <NewsletterSubscription 
                variant="default"
                title="Join Our Newsletter"
                description="Get product updates, cooking tips, and exclusive deals delivered to your inbox."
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
                <span className="text-accent">Premium</span> Flavor,{" "}
                <span className="text-accent">Authentic</span> Heritage
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Whether you're reconnecting with home or discovering African cuisine for the first time, MASIX brings
                premium flavor, culture, and convenience together in every pack.
              </p>
              <Link href="/menu">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                  Shop Soup Mixes
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="relative w-full  h-[400px] rounded-l-full overflow-hidden">
                <Image
                  src="/healthy-almond-vegetables-stew-1024x576 1.jpg"
                  alt="Homemade Nigerian soup with MASIX instant mix"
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
