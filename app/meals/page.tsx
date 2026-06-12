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

export default function MealsPage() {
  const [activeFilter, setActiveFilter] = useState("All Items")
  const [allMeals, setAllMeals] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { addItem } = useCart()
  const { toggleFavorite, isFavorite } = useFavorites()
  const { toast } = useToast()

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await menuApi.getMenuItems()
        if (response.status === "success" && response.data?.data) {
          setAllMeals(response.data.data.menuItems)
        }
      } catch (err) {
        console.error('Error fetching menu items:', err)
        setError(err instanceof Error ? err.message : 'Failed to load menu items')
      } finally {
        setLoading(false)
      }
    }

    fetchMenuItems()
  }, [])

  // Get unique categories for filters
  const categories = Array.from(new Set(allMeals.map(item => item.category)))
  const filters = ["All Items", ...categories]

  const filteredMeals = activeFilter === "All Items" 
    ? allMeals 
    : allMeals.filter((meal) => meal.category === activeFilter && meal.published && meal.availability)

  const handleAddToCart = (meal: MenuItem) => {
    addItem({
      id: meal._id,
      name: meal.name,
      price: meal.price,
      image: meal.images[0] || "/placeholder.svg",
    })
    toast({
      title: "Added to cart",
      description: `${meal.name} has been added to your cart.`,
    })
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Premium <span className="text-accent">Soup Mixes</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our range of authentic Nigerian instant soup mixes—easy to prepare at home with natural
              ingredients and bold, traditional flavor
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                onClick={() => setActiveFilter(filter)}
                className={
                  activeFilter === filter
                    ? "bg-accent hover:bg-accent/90 text-white"
                    : "border-accent text-accent hover:bg-accent hover:text-white bg-transparent"
                }
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Meals Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="h-8 w-8 animate-spin" />
              <span className="ml-2">Loading products...</span>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 text-lg mb-4">{error}</p>
              <Button onClick={() => window.location.reload()} variant="outline">
                Try Again
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredMeals.map((meal) => (
                <Card key={meal._id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <Link href={`/menu/${meal._id}`}>
                    <div className="relative h-48 bg-secondary">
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

          {!loading && !error && filteredMeals.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No products found in this category</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
