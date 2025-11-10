"use client"
import { notFound } from "next/navigation"
import { useEffect, useState } from "react"
import { menuApi } from "@/lib/api/menu"
import { MenuItem } from "@/lib/types/menu"
import MenuDetailClient from "./menu-detail-client"
import { MenuDetailSkeleton } from "@/components/ui/skeletons"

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
        const response = await menuApi.getMenuItemById(resolvedParams.id)
        
        if (response?.status === "success" && response?.data?.data) {
          setItem(response.data.data)
        } else {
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
    return <MenuDetailSkeleton />
  }

  if (error || !item) {
    notFound()
  }

  return <MenuDetailClient item={item} />
}
