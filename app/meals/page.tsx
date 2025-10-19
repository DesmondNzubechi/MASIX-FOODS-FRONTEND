"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ShoppingCart, Plus } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export default function MealsPage() {
  const [activeFilter, setActiveFilter] = useState("All Items")

  const allMeals = [
    {
      id: 1,
      name: "Jollof Rice",
      price: 2500,
      rating: 4.5,
      image: "/jollof-rice-in-package.jpg",
      category: "Rice",
    },
    {
      id: 2,
      name: "Fried Rice",
      price: 2800,
      rating: 4.8,
      image: "/fried-rice-in-package.jpg",
      category: "Rice",
    },
    {
      id: 3,
      name: "Chicken Soup",
      price: 3200,
      rating: 4.7,
      image: "/chicken-soup-in-package.jpg",
      category: "Soup",
    },
    {
      id: 4,
      name: "Vegetable Soup",
      price: 2900,
      rating: 4.6,
      image: "/vegetable-soup-in-package.jpg",
      category: "Soup",
    },
    {
      id: 5,
      name: "Egusi Soup",
      price: 3500,
      rating: 4.9,
      image: "/egusi-soup-in-package.jpg",
      category: "Soup",
    },
    {
      id: 6,
      name: "Ofada Rice",
      price: 3000,
      rating: 4.7,
      image: "/ofada-rice-in-package.jpg",
      category: "Rice",
    },
    {
      id: 7,
      name: "Vegetable Fried Rice",
      price: 2600,
      rating: 4.5,
      image: "/vegetable-fried-rice-package.jpg",
      category: "Veg",
    },
    {
      id: 8,
      name: "Mixed Vegetable Soup",
      price: 2700,
      rating: 4.6,
      image: "/mixed-veg-soup-package.jpg",
      category: "Veg",
    },
    {
      id: 9,
      name: "Rice & Chicken Combo",
      price: 4500,
      rating: 4.9,
      image: "/rice-chicken-combo-package.jpg",
      category: "Combo",
    },
    {
      id: 10,
      name: "Soup & Swallow Combo",
      price: 4200,
      rating: 4.8,
      image: "/soup-swallow-combo-package.jpg",
      category: "Combo",
    },
  ]

  const filters = ["All Items", "Veg", "Combo", "Soup"]

  const filteredMeals =
    activeFilter === "All Items" ? allMeals : allMeals.filter((meal) => meal.category === activeFilter)

  return (
    <div className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Wide Range of <span className="text-accent">Meals</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our diverse menu of delicious meals prepared with fresh ingredients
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMeals.map((meal) => (
              <Card key={meal.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 bg-secondary">
                  <Image src={meal.image || "/placeholder.svg"} alt={meal.name} fill className="object-cover" />
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{meal.name}</h3>
                      <p className="text-sm text-muted-foreground">{meal.category}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-accent/10 px-2 py-1 rounded">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span className="text-sm font-medium">{meal.rating}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Price</p>
                      <p className="text-xl font-bold text-accent">₦{meal.price.toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="h-9 w-9 p-0 bg-transparent">
                        <Plus className="w-4 h-4" />
                      </Button>
                      <Button size="sm" className="bg-accent hover:bg-accent/90 text-white">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredMeals.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No meals found in this category</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
