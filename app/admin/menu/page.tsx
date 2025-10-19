"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Search, Edit, Trash2, ImageIcon } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const menuItems = [
  {
    id: 1,
    name: "Jollof Rice",
    description: "Classic Nigerian jollof rice with rich tomato flavor",
    price: 15.0,
    category: "Rice",
    stock: "In Stock",
    image: "/jollof-rice-in-package.jpg",
  },
  {
    id: 2,
    name: "Fried Rice",
    description: "Delicious fried rice with vegetables and protein",
    price: 18.0,
    category: "Rice",
    stock: "In Stock",
    image: "/fried-rice-in-package.jpg",
  },
  {
    id: 3,
    name: "Egusi Soup",
    description: "Traditional Nigerian soup with melon seeds",
    price: 25.0,
    category: "Soup",
    stock: "Low Stock",
    image: "/egusi-soup-in-package.jpg",
  },
  {
    id: 4,
    name: "Chicken Soup",
    description: "Hearty chicken soup with vegetables",
    price: 15.0,
    category: "Soup",
    stock: "In Stock",
    image: "/chicken-soup-in-package.jpg",
  },
  {
    id: 5,
    name: "Vegetable Soup",
    description: "Healthy vegetable soup packed with nutrients",
    price: 12.0,
    category: "Soup",
    stock: "Out of Stock",
    image: "/vegetable-soup-in-package.jpg",
  },
  {
    id: 6,
    name: "Ofada Rice",
    description: "Local Nigerian rice with special sauce",
    price: 20.0,
    category: "Rice",
    stock: "In Stock",
    image: "/ofada-rice-in-package.jpg",
  },
]

export default function MenuManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<(typeof menuItems)[0] | null>(null)

  const filteredItems = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const MenuItemForm = ({ item, onClose }: { item?: (typeof menuItems)[0]; onClose: () => void }) => (
    <div className="space-y-4">
      <div>
        <Label htmlFor="name">Item Name</Label>
        <Input id="name" placeholder="Enter item name" defaultValue={item?.name} />
      </div>
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" placeholder="Enter description" defaultValue={item?.description} rows={3} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="price">Price ($)</Label>
          <Input id="price" type="number" placeholder="0.00" defaultValue={item?.price} />
        </div>
        <div>
          <Label htmlFor="category">Category</Label>
          <Select defaultValue={item?.category || "Rice"}>
            <SelectTrigger id="category">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Rice">Rice</SelectItem>
              <SelectItem value="Soup">Soup</SelectItem>
              <SelectItem value="Combo">Combo</SelectItem>
              <SelectItem value="Sides">Sides</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <Label htmlFor="stock">Stock Status</Label>
        <Select defaultValue={item?.stock || "In Stock"}>
          <SelectTrigger id="stock">
            <SelectValue placeholder="Select stock status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="In Stock">In Stock</SelectItem>
            <SelectItem value="Low Stock">Low Stock</SelectItem>
            <SelectItem value="Out of Stock">Out of Stock</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="image">Image</Label>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="w-full bg-transparent">
            <ImageIcon className="h-4 w-4 mr-2" />
            Upload Image
          </Button>
        </div>
      </div>
      <div className="flex gap-2 pt-4">
        <Button onClick={onClose} className="flex-1">
          {item ? "Update Item" : "Add Item"}
        </Button>
        <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
          Cancel
        </Button>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Menu Management</h1>
          <p className="text-muted-foreground mt-1">Manage your restaurant menu items</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add New Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Menu Item</DialogTitle>
              <DialogDescription>Fill in the details to add a new item to your menu</DialogDescription>
            </DialogHeader>
            <MenuItemForm onClose={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Menu Items Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 bg-secondary">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                <Badge
                  className={`absolute top-2 right-2 ${
                    item.stock === "In Stock"
                      ? "bg-green-100 text-green-700"
                      : item.stock === "Low Stock"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.stock}
                </Badge>
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <CardDescription className="mt-1">{item.category}</CardDescription>
                  </div>
                  <p className="text-xl font-bold text-primary">${item.price.toFixed(2)}</p>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-transparent"
                        onClick={() => setEditingItem(item)}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Edit Menu Item</DialogTitle>
                        <DialogDescription>Update the details of this menu item</DialogDescription>
                      </DialogHeader>
                      <MenuItemForm item={item} onClose={() => setEditingItem(null)} />
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
