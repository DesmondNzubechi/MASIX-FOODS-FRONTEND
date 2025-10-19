"use client"
import { notFound } from "next/navigation"
import { menuItems } from "@/lib/menu-data"
import MenuDetailClient from "./menu-detail-client"

export default async function MenuDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  const item = menuItems.find((i) => i.id === resolvedParams.id)

  if (!item) {
    notFound()
  }

  return <MenuDetailClient item={item} />
}
