"use client"
import { notFound } from "next/navigation"
import { useEffect, useState } from "react"
import { menuApi } from "@/lib/api/menu"
import { MenuItem } from "@/lib/types/menu"
import MenuDetailClient from "./menu-detail-client"

export default function MenuDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [item, setItem] = useState<MenuItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMenuItem = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const resolvedParams = await params
        console.log('Menu Detail: Fetching menu item with ID:', resolvedParams.id)
        const response = await menuApi.getMenuItemById(resolvedParams.id)
        console.log('Menu Detail: API Response:', response)
        
        if (response?.status === "success" && response?.data?.data) {
          console.log('Menu Detail: Setting menu item:', response.data.data)
          setItem(response.data.data)
        } else {
          console.log('Menu Detail: Menu item not found or invalid response')
          setError('Menu item not found')
        }
      } catch (err) {
        console.error('Error fetching menu item:', err)
        setError(err instanceof Error ? err.message : 'Failed to load menu item')
      } finally {
        setLoading(false)
      }
    }

    fetchMenuItem()
  }, [params])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading menu item...</p>
        </div>
      </div>
    )
  }

  if (error || !item) {
    notFound()
  }

  return <MenuDetailClient item={item} />
}
