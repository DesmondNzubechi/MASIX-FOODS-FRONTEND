"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface FavoriteItem {
  _id: string
  name: string
  price: number
  images: string[]
  description?: string
  category?: string
  ratings?: number
  numReviews?: number
}

interface FavoritesContextType {
  items: FavoriteItem[]
  addFavorite: (item: FavoriteItem) => void
  removeFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
  toggleFavorite: (item: FavoriteItem) => void
  totalFavorites: number
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<FavoriteItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("masix-favorites")
    if (savedFavorites) {
      try {
        setItems(JSON.parse(savedFavorites))
      } catch (error) {
        console.error("Failed to load favorites:", error)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("masix-favorites", JSON.stringify(items))
    }
  }, [items, isLoaded])

  const addFavorite = (item: FavoriteItem) => {
    setItems((prev) => {
      // Check if item already exists
      const existingItem = prev.find((i) => i._id === item._id)
      if (existingItem) {
        return prev // Don't add duplicates
      }
      return [...prev, item]
    })
  }

  const removeFavorite = (id: string) => {
    setItems((prev) => prev.filter((item) => item._id !== id))
  }

  const isFavorite = (id: string) => {
    return items.some((item) => item._id === id)
  }

  const toggleFavorite = (item: FavoriteItem) => {
    if (isFavorite(item._id)) {
      removeFavorite(item._id)
    } else {
      addFavorite(item)
    }
  }

  const totalFavorites = items.length

  return (
    <FavoritesContext.Provider
      value={{
        items,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite,
        totalFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider")
  }
  return context
}

