"use client"

import { useState, useEffect, FormEvent } from "react"
import { motion } from "framer-motion"
import { Plus, Search, Edit, Trash2, ImageIcon, Loader2, Eye, EyeOff } from "lucide-react"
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
import { menuApi } from "@/lib/api/menu"
import { MenuItem } from "@/lib/types/menu"
import { useToast } from "@/hooks/use-toast"
import { MenuGridSkeleton } from "@/components/ui/skeletons"
import { ConfirmationModal } from "@/components/ui/confirmation-modal"

export default function MenuManagement() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [mounted, setMounted] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [itemToDelete, setItemToDelete] = useState<string | null>(null)
  const [itemToPublish, setItemToPublish] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    setMounted(true)
    const fetchMenuItems = async () => {
      try {
        setLoading(true)
        const response = await menuApi.getAllMenuItems()
        if (response.status === "success" && response.data?.data.menuItems) {
          setMenuItems(response?.data?.data.menuItems)
        } 
      } catch (error) {
        console.error('Error fetching menu items:', error)
        toast({
          title: "Error",
          description: "Failed to load menu items",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchMenuItems()
  }, [toast])

  const filteredItems = Array.isArray(menuItems) ? menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  ) : []

  const handleDeleteItem = async (id: string) => {
    try {
      setIsDeleting(true)
      const response = await menuApi.deleteMenuItem(id)
      if (response.success) {
        setMenuItems(menuItems.filter(item => item._id !== id))
        setItemToDelete(null)
        toast({
          title: "Success",
          description: "Menu item deleted successfully",
        })
      }
    } catch (error) {
      console.error('Error deleting menu item:', error)
      toast({
        title: "Error",
        description: "Failed to delete menu item",
        variant: "destructive",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  const handlePublishItem = async (id: string) => {
    try {
      const response = await menuApi.publishMenuItem(id)
      if (response.status === "success") {
        setMenuItems(menuItems.map(item => 
          item._id === id ? { ...item, published: true } : item
        ))
        setItemToPublish(null)
        toast({
          title: "Success",
          description: "Menu item published successfully",
        })
      }
    } catch (error) {
      console.error('Error publishing menu item:', error)
      toast({
        title: "Error",
        description: "Failed to publish menu item",
        variant: "destructive",
      })
    }
  }

  const handleUnpublishItem = async (id: string) => {
    try {
      const response = await menuApi.unpublishMenuItem(id)
      if (response.status === "success") {
        setMenuItems(menuItems.map(item => 
          item._id === id ? { ...item, published: false } : item
        ))
        setItemToPublish(null)
        toast({
          title: "Success",
          description: "Menu item unpublished successfully",
        })
      }
    } catch (error) {
      console.error('Error unpublishing menu item:', error)
      toast({
        title: "Error",
        description: "Failed to unpublish menu item",
        variant: "destructive",
      })
    }
  }

  const MenuItemForm = ({ item, onClose }: { item?: MenuItem; onClose: () => void }) => {
    const [formData, setFormData] = useState({
      name: item?.name || "",
      description: item?.description || "",
      price: item?.price || 0,
      category: item?.category || "Main Course",
      availability: item?.availability ?? true,
      stock: item?.stock || 0,
      featured: item?.featured ?? false,
      discount: item?.discount || 0,
    })
    const [images, setImages] = useState<File[]>([])
    const [existingImages, setExistingImages] = useState<string[]>(item?.images || [])
    const [imagesToRemove, setImagesToRemove] = useState<string[]>([])
    const [keepExistingImages, setKeepExistingImages] = useState(true)
    const [dragActive, setDragActive] = useState(false)

    const handleInputChange = (field: string, value: any) => {
      setFormData(prev => ({ ...prev, [field]: value }))
    }

    const handleDrag = (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (e.type === "dragenter" || e.type === "dragover") {
        setDragActive(true)
      } else if (e.type === "dragleave") {
        setDragActive(false)
      }
    }

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setDragActive(false)
      
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const files = Array.from(e.dataTransfer.files)
        const imageFiles = files.filter(file => file.type.startsWith('image/'))
        setImages(prev => [...prev, ...imageFiles])
      }
    }

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        const files = Array.from(e.target.files)
        const imageFiles = files.filter(file => file.type.startsWith('image/'))
        setImages(prev => [...prev, ...imageFiles])
      }
    }

    const removeImage = (index: number) => {
      setImages(prev => prev.filter((_, i) => i !== index))
    }
    
    const removeExistingImage = (imageUrl: string) => {
      setImagesToRemove(prev => [...prev, imageUrl])
      setExistingImages(prev => prev.filter(img => img !== imageUrl))
    }
    
    const undoRemoveExistingImage = (imageUrl: string) => {
      setImagesToRemove(prev => prev.filter(img => img !== imageUrl))
      setExistingImages(prev => [...prev, imageUrl])
    }

    const handleSubmit = async (e: FormEvent) => {
      e.preventDefault()
      if (!formData.name || !formData.description || formData.price <= 0) {
        toast({
          title: "Error",
          description: "Please fill in all required fields",
          variant: "destructive",
        })
        return
      }

      // Validation for new items
      if (images.length === 0 && !item) {
        toast({
          title: "Error",
          description: "Please upload at least one image",
          variant: "destructive",
        })
        return
      }

      // Validation for updates: ensure at least one image remains
      if (item) {
        const finalImagesCount = existingImages.length + images.length
        if (finalImagesCount === 0) {
          toast({
            title: "Error",
            description: "At least one image must remain",
            variant: "destructive",
          })
          return
        }
      }

      setIsCreating(true)
      try {
        if (item) {
          // Update existing item
          const updateData: any = {
            ...formData,
          }
          
          // Handle new images if any
          if (images.length > 0) {
            updateData.images = images
            updateData.keepExistingImages = keepExistingImages
          }
          
          // Handle images to remove
          if (imagesToRemove.length > 0) {
            updateData.imagesToRemove = imagesToRemove
          }
          
          // If no new images and no images to remove, but we're updating other fields
          // we need to ensure existing images are kept
          if (images.length === 0 && imagesToRemove.length === 0 && existingImages.length > 0) {
            // This means keep all existing images
            // No need to send keepExistingImages or imagesToRemove
          }
          
          console.log('Submitting update with data:', updateData)
          
          const response = await menuApi.updateMenuItem(item._id, updateData)
          
          if (response.status === "success") {
            // Refresh the menu items list
            const refreshResponse = await menuApi.getAllMenuItems()
            if (refreshResponse.status === "success" && refreshResponse.data?.data) {
              setMenuItems(refreshResponse.data.data.menuItems)
            }
            
            toast({
              title: "Success",
              description: "Menu item updated successfully",
            })
            onClose()
          }
        } else {
          // Create new item
          const response = await menuApi.createMenuItem({
            ...formData,
            images: images,
          })
          
          if (response.status === "success") {
            // Refresh the menu items list
            const refreshResponse = await menuApi.getAllMenuItems()
            if (refreshResponse.status === "success" && refreshResponse.data?.data) {
              setMenuItems(refreshResponse.data.data.menuItems)
            }
            
            toast({
              title: "Success",
              description: "Menu item created successfully",
            })
            onClose()
          }
        }
      } catch (error) {
        console.error('Error saving menu item:', error)
        toast({
          title: "Error",
          description: "Failed to save menu item",
          variant: "destructive",
        })
      } finally {
        setIsCreating(false)
      }
    }

    return (
      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Item Name *</Label>
          <Input 
            id="name" 
            placeholder="Enter item name" 
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="description">Description *</Label>
          <Textarea 
            id="description" 
            placeholder="Enter description" 
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            rows={3} 
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="price">Price (₦) *</Label>
            <Input 
              id="price" 
              type="number" 
              placeholder="0" 
              value={formData.price}
              onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)}
            />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
              <SelectTrigger id="category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Main Course">Main Course</SelectItem>
                <SelectItem value="Soup">Soup</SelectItem>
                <SelectItem value="Combo">Combo</SelectItem>
                <SelectItem value="Sides">Sides</SelectItem>
                <SelectItem value="Rice">Rice</SelectItem>
                <SelectItem value="Vegetarian">Vegetarian</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="availability">Availability</Label>
            <Select value={formData.availability.toString()} onValueChange={(value) => handleInputChange('availability', value === 'true')}>
              <SelectTrigger id="availability">
                <SelectValue placeholder="Select availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="true">Available</SelectItem>
                <SelectItem value="false">Out of Stock</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="stock">Stock Quantity</Label>
            <Input 
              id="stock" 
              type="number" 
              placeholder="0" 
              value={formData.stock}
              onChange={(e) => handleInputChange('stock', parseInt(e.target.value) || 0)}
              min="0"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="featured">Featured</Label>
            <Select value={formData.featured.toString()} onValueChange={(value) => handleInputChange('featured', value === 'true')}>
              <SelectTrigger id="featured">
                <SelectValue placeholder="Select featured status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="true">Featured</SelectItem>
                <SelectItem value="false">Not Featured</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="discount">Discount (%)</Label>
            <Input 
              id="discount" 
              type="number" 
              placeholder="0" 
              value={formData.discount}
              onChange={(e) => handleInputChange('discount', parseFloat(e.target.value) || 0)}
              min="0" 
              max="100" 
            />
          </div>
        </div>
        
        {/* Existing Images (for editing) */}
        {item && existingImages.length > 0 && (
          <div>
            <Label>Current Images</Label>
            <div className="mt-2">
              <div className="flex items-center gap-2 mb-3">
                <input
                  type="checkbox"
                  id="keep-existing"
                  checked={keepExistingImages}
                  onChange={(e) => setKeepExistingImages(e.target.checked)}
                  className="rounded"
                />
                <label htmlFor="keep-existing" className="text-sm">
                  Keep existing images when adding new ones
                </label>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                Click the × button on any image to mark it for removal
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {existingImages.map((imageUrl, index) => (
                  <div key={index} className="relative group">
                    <Image
                      src={imageUrl}
                      alt={`Current ${index + 1}`}
                      width={100}
                      height={100}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeExistingImage(imageUrl)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove this image"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {/* Images to Remove */}
        {imagesToRemove.length > 0 && (
          <div>
            <Label className="text-orange-600">Images to Remove</Label>
            <div className="mt-2">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {imagesToRemove.map((imageUrl, index) => (
                  <div key={index} className="relative group">
                    <Image
                      src={imageUrl}
                      alt={`Removed ${index + 1}`}
                      width={100}
                      height={100}
                      className="w-full h-24 object-cover rounded-lg opacity-50"
                    />
                    <button
                      onClick={() => undoRemoveExistingImage(imageUrl)}
                      className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ↶
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Drag and Drop Image Upload */}
        <div>
          <Label>New Images</Label>
          <div
            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
              dragActive ? 'border-accent bg-accent/5' : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="cursor-pointer">
              <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-sm text-gray-600 mb-2">
                Drag and drop images here, or <span className="text-accent font-medium">click to browse</span>
              </p>
              <p className="text-xs text-gray-500">Supports: JPG, PNG, GIF, WebP</p>
            </label>
          </div>
          
          {/* New Image Preview */}
          {images.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium mb-2">New Images:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(image)}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-4">
          <Button 
            onClick={handleSubmit} 
            className="flex-1"
            disabled={isCreating}
          >
            {isCreating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                {item ? "Updating..." : "Creating..."}
              </>
            ) : (
              item ? "Update Item" : "Create Item"
            )}
          </Button>
          <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
            Cancel
          </Button>
        </div>
      </div>
    )
  }

  if (!mounted) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading...</span>
      </div>
    )
  }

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
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Menu Item</DialogTitle>
              <DialogDescription>Fill in the details to add a new item to your menu</DialogDescription>
            </DialogHeader>
            <MenuItemForm key="add" onClose={() => setIsAddDialogOpen(false)} />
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
      {loading ? (
        <MenuGridSkeleton count={6} />
      ) : (
        <div className="grid gap-6 self-center md:grid-cols-2  lg:grid-cols-3">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 bg-secondary">
                  <Image src={item.images[0]} alt={item.name} fill className="object-cover w-cover " />
                  <div className="absolute top-2 left-2 flex gap-1">
                    <Badge
                      className={`${
                        item.availability
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.availability ? "Available" : "Out of Stock"}
                    </Badge>
                    {item.featured && (
                      <Badge className="bg-blue-100 text-blue-700">Featured</Badge>
                    )}
                    {item.discount && item.discount > 0 && (
                      <Badge className="bg-orange-100 text-orange-700">-{item.discount}%</Badge>
                    )}
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <CardDescription className="mt-1">{item.category}</CardDescription>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">₦{item.price.toLocaleString()}</p>
                      {item.discount && item.discount > 0 && (
                        <p className="text-sm text-red-600 line-through">
                          ₦{(item.price * (1 - item.discount / 100)).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                  <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                    <span>Rating: {item.ratings.toFixed(1)}</span>
                    <span>•</span>
                    <span>{item.numReviews} reviews</span>
                  </div>
                  <div className="flex gap-2">
                    <Dialog open={editingItem?._id === item._id} onOpenChange={(open) => !open && setEditingItem(null)}>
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
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Edit Menu Item</DialogTitle>
                          <DialogDescription>Update the details of this menu item</DialogDescription>
                        </DialogHeader>
                        <MenuItemForm key={item._id} item={item} onClose={() => setEditingItem(null)} />
                      </DialogContent>
                    </Dialog>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 bg-transparent"
                      onClick={() => setItemToPublish(item.published ? `unpublish-${item._id}` : item._id)}
                    >
                      {item.published ? (
                        <>
                          <EyeOff className="h-4 w-4 mr-2" />
                          Unpublish
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4 mr-2" />
                          Publish
                        </>
                      )}
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 bg-transparent text-red-600 hover:text-red-700"
                      onClick={() => setItemToDelete(item._id)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={() => itemToDelete && handleDeleteItem(itemToDelete)}
        title="Delete Menu Item"
        description="Are you sure you want to delete this menu item? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
        isLoading={isDeleting}
      />

      {/* Publish/Unpublish Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!itemToPublish}
        onClose={() => setItemToPublish(null)}
        onConfirm={() => {
          if (itemToPublish) {
            const id = itemToPublish.startsWith('unpublish-') ? itemToPublish.replace('unpublish-', '') : itemToPublish
            if (itemToPublish.startsWith('unpublish-')) {
              handleUnpublishItem(id)
            } else {
              handlePublishItem(id)
            }
          }
        }}
        title={itemToPublish?.startsWith('unpublish-') ? "Unpublish Menu Item" : "Publish Menu Item"}
        description={itemToPublish?.startsWith('unpublish-') 
          ? "Are you sure you want to unpublish this menu item? It will no longer be visible to customers."
          : "Are you sure you want to publish this menu item? It will be visible to customers."
        }
        confirmText={itemToPublish?.startsWith('unpublish-') ? "Unpublish" : "Publish"}
        cancelText="Cancel"
        variant="default"
        isLoading={false}
      />
    </div>
  )
}
