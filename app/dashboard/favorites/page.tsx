"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Heart, Star, ShoppingCart, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"

const initialFavorites = [
  {
    id: 1,
    name: "Jollof Rice",
    price: 1500,
    image: "/jollof-rice-in-package.jpg",
    rating: 4.8,
    reviews: 124,
    category: "Rice",
  },
  {
    id: 2,
    name: "Chicken Soup",
    price: 1500,
    image: "/chicken-soup-in-package.jpg",
    rating: 4.9,
    reviews: 98,
    category: "Soup",
  },
  {
    id: 3,
    name: "Fried Rice",
    price: 1800,
    image: "/fried-rice-in-package.jpg",
    rating: 4.7,
    reviews: 156,
    category: "Rice",
  },
  {
    id: 4,
    name: "Vegetable Soup",
    price: 2000,
    image: "/vegetable-soup-in-package.jpg",
    rating: 4.6,
    reviews: 87,
    category: "Soup",
  },
  {
    id: 5,
    name: "Egusi Soup",
    price: 2200,
    image: "/egusi-soup-in-package.jpg",
    rating: 4.9,
    reviews: 203,
    category: "Soup",
  },
  {
    id: 6,
    name: "Ofada Rice",
    price: 1600,
    image: "/ofada-rice-in-package.jpg",
    rating: 4.5,
    reviews: 76,
    category: "Rice",
  },
]

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState(initialFavorites)
  const { addToCart } = useCart()

  const handleRemoveFavorite = (id: number) => {
    setFavorites(favorites.filter((item) => item.id !== id))
  }

  const handleAddToCart = (meal: any) => {
    addToCart({
      id: meal.id,
      name: meal.name,
      price: meal.price,
      image: meal.image,
      quantity: 1,
    })
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground mb-2">My Favorites</h1>
        <p className="text-muted-foreground">
          {favorites.length} saved meal{favorites.length !== 1 ? "s" : ""}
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
              key={meal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="relative aspect-square">
                  <Image src={meal.image || "/placeholder.svg"} alt={meal.name} fill className="object-cover" />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleRemoveFavorite(meal.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                  <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
                    {meal.category}
                  </div>
                </div>
                <CardContent className="p-4">
                  <Link href={`/menu/${meal.id}`}>
                    <h3 className="font-semibold text-foreground mb-2 hover:text-primary transition-colors">
                      {meal.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium text-foreground">{meal.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">({meal.reviews} reviews)</span>
                  </div>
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
              <p className="text-muted-foreground mb-4">Start adding your favorite meals to see them here.</p>
              <Link href="/menu">
                <Button className="bg-primary hover:bg-primary/90">Browse Menu</Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
