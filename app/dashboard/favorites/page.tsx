"use client"

import { motion } from "framer-motion"
import { Heart, Star, ShoppingCart, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { useFavorites } from "@/lib/favorites-context"
import { useToast } from "@/hooks/use-toast"

export default function FavoritesPage() {
  const { items: favorites, removeFavorite } = useFavorites()
  const { addItem } = useCart()
  const { toast } = useToast()

  const handleRemoveFavorite = (id: string) => {
    removeFavorite(id)
    toast({
      title: "Removed from favorites",
      description: "Item has been removed from your favorites.",
    })
  }

  const handleAddToCart = (meal: any) => {
    addItem({
      id: meal._id,
      name: meal.name,
      price: meal.price,
      image: meal.images?.[0] || "/placeholder.svg",
      quantity: 1,
    })
    toast({
      title: "Added to cart",
      description: `${meal.name} has been added to your cart.`,
    })
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground mb-2">My Favorites</h1>
        <p className="text-muted-foreground">
          {favorites.length} saved product{favorites.length !== 1 ? "s" : ""}
        </p>
      </motion.div>

      {favorites.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {favorites.map((meal, index) => (
            <motion.div
              key={meal._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="relative aspect-square">
                  <Image 
                    src={meal.images?.[0] || "/placeholder.svg"} 
                    alt={meal.name} 
                    fill 
                    className="object-cover" 
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleRemoveFavorite(meal._id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                  {meal.category && (
                    <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
                      {meal.category}
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <Link href={`/menu/${meal._id}`}>
                    <h3 className="font-semibold text-foreground mb-2 hover:text-primary transition-colors">
                      {meal.name}
                    </h3>
                  </Link>
                  {meal.ratings && (
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium text-foreground">{meal.ratings.toFixed(1)}</span>
                      </div>
                      {meal.numReviews && (
                        <span className="text-sm text-muted-foreground">({meal.numReviews} reviews)</span>
                      )}
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-bold text-foreground">₦{meal.price.toLocaleString()}</p>
                    <Button size="sm" onClick={() => handleAddToCart(meal)} className="bg-primary hover:bg-primary/90">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="p-12 text-center">
              <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No favorites yet</h3>
              <p className="text-muted-foreground mb-4">Start adding your favorite soup mixes to see them here.</p>
              <Link href="/menu">
                <Button className="bg-primary hover:bg-primary/90">Shop Products</Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
