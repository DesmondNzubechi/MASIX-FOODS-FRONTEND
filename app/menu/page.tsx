"use client"

import { useState, useEffect, useMemo } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Star, Plus, Loader2, Heart } from "lucide-react"
import { menuApi } from "@/lib/api/menu"
import { MenuItem, MenuFilters } from "@/lib/types/menu"
import { useCart } from "@/lib/cart-context"
import { useFavorites } from "@/lib/favorites-context"
import { useToast } from "@/hooks/use-toast"
import { MenuGridSkeleton, MenuItemSkeleton } from "@/components/ui/skeletons"

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { addItem } = useCart()
  const { toggleFavorite, isFavorite } = useFavorites()
  const { toast } = useToast()

  // Fetch menu items on component mount
  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        setLoading(true)
        setError(null)

        // Fetch all menu items and featured items in parallel
        const [menuResponse, featuredResponse] = await Promise.all([
          menuApi.getMenuItems(),
          menuApi.getFeaturedMenuItems() 
        ])

        console.log('Full Menu Response:', JSON.stringify(menuResponse, null, 2))
        console.log('Featured Response:', featuredResponse)

        if (menuResponse.status === "success" && menuResponse.data) {
          console.log('menuResponse.data:', menuResponse.data)
          console.log('menuResponse.data.data:', menuResponse.data.data)
           
          const items = Array.isArray(menuResponse.data.data) 
            ? menuResponse.data.data 
            : menuResponse.data.data?.menuItems || []
          console.log('Extracted menu items:', items)
          setMenuItems(items)
        } else {
          console.log('No menu items found in response')
          setMenuItems([])
        }

        if (featuredResponse.status === "success" && featuredResponse.data?.data) {
          const items = Array.isArray(featuredResponse.data.data) 
            ? featuredResponse.data.data 
            : featuredResponse.data.data.menuItems || []
          console.log('Featured items array:', items)
          setFeaturedItems(items)
        } else {
          console.log('No featured items found in response')
          setFeaturedItems([])
        }
      } catch (err) {
        console.error('Error fetching menu data:', err)
        setError(err instanceof Error ? err.message : 'Failed to load menu items')
        // Set empty arrays as fallback
        setMenuItems([])
        setFeaturedItems([])
      } finally {
        setLoading(false)
      }
    }

    fetchMenuData()
  }, [])

  // Filter menu items based on search and category
  const filteredItems = useMemo(() => {
    if (!Array.isArray(menuItems) || menuItems.length === 0) return []
    
    return menuItems.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
      return matchesSearch && matchesCategory && item.availability
    })
  }, [menuItems, searchQuery, categoryFilter])

  // Get unique categories for filter dropdown
  const categories = useMemo(() => {
    if (!Array.isArray(menuItems) || menuItems.length === 0) return []
    
    const uniqueCategories = Array.from(new Set(menuItems.map(item => item.category)))
    return uniqueCategories.sort()
  }, [menuItems])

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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Menu</h1>
              <p className="text-lg text-primary-foreground/90">
                Explore our delicious selection of authentic meals prepared with love and premium ingredients
              </p>
            </motion.div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="py-12 bg-secondary/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-8 text-center">Featured Dishes</h2>
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <MenuItemSkeleton />
                  <MenuItemSkeleton />
                  <MenuItemSkeleton />
                </div>
              ) : featuredItems && featuredItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {featuredItems.map((item, index) => (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                        <Link href={`/menu/${item._id}`}>
                          <div className="relative h-48 w-full">
                            <Image
                              src={item.images[0] || "/placeholder.svg"}
                              alt={item.name}
                              fill
                              className="object-cover "
                            />
                            <div className="absolute top-2 right-2 bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                              Featured
                            </div>
                            {item.discount && item.discount > 0 && (
                              <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                                -{item.discount}%
                              </div>
                            )}
                          </div>
                        </Link>
                        <CardContent className="p-4">
                          <Link href={`/menu/${item._id}`}>
                            <h3 className="font-semibold text-lg mb-2 hover:text-accent transition-colors">
                              {item.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{item.ratings.toFixed(1)}</span>
                            </div>
                            <span className="text-sm text-muted-foreground">({item.numReviews} reviews)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {item.discount && item.discount > 0 ? (
                                <>
                                  <span className="text-lg font-bold text-red-600">
                                    ₦{(item.price * (1 - item.discount / 100)).toLocaleString()}
                                  </span>
                                  <span className="text-sm text-muted-foreground line-through">
                                    ₦{item.price.toLocaleString()}
                                  </span>
                                </>
                              ) : (
                                <span className="text-xl font-bold text-accent">₦{item.price.toLocaleString()}</span>
                              )}
                            </div>
                          </div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                          <Button 
                            onClick={() => handleAddToCart(item)} 
                            className="w-full bg-accent hover:bg-accent/90"
                            disabled={!item.availability}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            {item.availability ? 'Add to Cart' : 'Out of Stock'}
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : null}
            </motion.div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search meals..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories && categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </motion.div>

            {/* Menu Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-8 text-center">All Meals</h2>
              
              {loading ? (
                <MenuGridSkeleton count={8} />
              ) : error ? (
                <div className="text-center py-12">
                  <p className="text-red-600 text-lg mb-4">{error}</p>
                  <Button onClick={() => window.location.reload()} variant="outline">
                    Try Again
                  </Button>
                </div>
              ) : filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
                  {filteredItems.map((item, index) => (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.05 }}
                    >
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col group">
                        <Link href={`/menu/${item._id}`}>
                          <div className="relative h-48 w-full">
                            <Image
                              src={item.images[0] || "/placeholder.svg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                            {item.discount && item.discount > 0 && (
                              <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                                -{item.discount}%
                              </div>
                            )}
                            <Button
                              size="icon"
                              variant="ghost"
                              className="absolute top-2 left-2 h-8 w-8 rounded-full bg-white/90 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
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
                              <Heart className={`h-4 w-4 ${isFavorite(item._id) ? 'fill-red-500 text-red-500' : ''}`} />
                            </Button>
                          </div>
                        </Link>
                        <CardContent className="p-4 flex-1 flex flex-col">
                          <Link href={`/menu/${item._id}`}>
                            <h3 className="font-semibold text-lg mb-2 hover:text-accent transition-colors">
                              {item.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2 flex-1">{item.description}</p>
                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{item.ratings.toFixed(1)}</span>
                            </div>
                            <span className="text-sm text-muted-foreground">({item.numReviews} reviews)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {item.discount && item.discount > 0 ? (
                                <>
                                  <span className="text-lg font-bold text-red-600">
                                    ₦{(item.price * (1 - item.discount / 100)).toLocaleString()}
                                  </span>
                                  <span className="text-sm text-muted-foreground line-through">
                                    ₦{item.price.toLocaleString()}
                                  </span>
                                </>
                              ) : (
                                <span className="text-xl font-bold text-accent">₦{item.price.toLocaleString()}</span>
                              )}
                            </div>
                          </div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                          <Button 
                            onClick={() => handleAddToCart(item)} 
                            className="w-full bg-accent hover:bg-accent/90"
                            disabled={!item.availability}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            {item.availability ? 'Add to Cart' : 'Out of Stock'}
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No meals found matching your search.</p>
                </div>
              )}
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
