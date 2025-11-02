"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { MapPin, Plus, Edit, Trash2, Home, Loader2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import { userApi } from "@/lib/api/user"
import { DeliveryAddress } from "@/lib/types/user"
import { ConfirmationModal } from "@/components/ui/confirmation-modal"

export default function AddressesPage() {
  const { user, refreshUser } = useAuth()
  const { toast } = useToast()
  
  const [addresses, setAddresses] = useState<DeliveryAddress[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [addressToDelete, setAddressToDelete] = useState<string | null>(null)
  const [editingAddress, setEditingAddress] = useState<DeliveryAddress | null>(null)
  const [formData, setFormData] = useState({
    street: "",
    city: "",
    state: "",
    country: "Nigeria",
    zipCode: "",
    phoneNumber: "",
    deliveryInstructions: "",
    isDefault: false,
  })

  // Fetch addresses on mount
  useEffect(() => {
    fetchAddresses()
  }, [])

  const fetchAddresses = async () => {
    try {
      setLoading(true)
      const response = await userApi.getDeliveryAddresses()
      if (response.data?.data?.addresses) {
        setAddresses(response.data.data.addresses)
      } else {
        setAddresses([])
      }
    } catch (error) {
      console.error('Error fetching addresses:', error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to load addresses",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAddAddress = () => {
    setEditingAddress(null)
    setFormData({
      street: "",
      city: "",
      state: "",
      country: "Nigeria",
      zipCode: "",
      phoneNumber: "",
      deliveryInstructions: "",
      isDefault: false,
    })
    setIsDialogOpen(true)
  }

  const handleEditAddress = (address: DeliveryAddress) => {
    setEditingAddress(address)
    setFormData({
      street: address.street || "",
      city: address.city || "",
      state: address.state || "",
      country: address.country || "Nigeria",
      zipCode: address.zipCode || "",
      phoneNumber: address.phoneNumber || "",
      deliveryInstructions: address.deliveryInstructions || "",
      isDefault: address.isDefault || false,
    })
    setIsDialogOpen(true)
  }

  const handleDeleteAddress = async () => {
    if (!addressToDelete) return
    
    try {
      await userApi.deleteDeliveryAddress(addressToDelete)
      await fetchAddresses()
      await refreshUser() // Refresh user data
      setShowDeleteModal(false)
      setAddressToDelete(null)
      toast({
        title: "Success",
        description: "Address deleted successfully",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete address",
        variant: "destructive",
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      if (editingAddress && editingAddress._id) {
        // Update existing address
        await userApi.updateDeliveryAddress(editingAddress._id, formData)
        toast({
          title: "Success",
          description: "Address updated successfully",
        })
      } else {
        // Add new address
        await userApi.addDeliveryAddress(formData)
        toast({
          title: "Success",
          description: "Address added successfully",
        })
      }
      
      await fetchAddresses()
      await refreshUser() // Refresh user data
      setIsDialogOpen(false)
      setEditingAddress(null)
    } catch (error) {
      console.error('Submit error:', error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save address",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Delivery Addresses</h1>
            <p className="text-muted-foreground">Manage your saved delivery locations</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAddAddress} className="bg-primary hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                Add Address
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingAddress ? "Edit Address" : "Add New Address"}</DialogTitle>
                <DialogDescription>
                  {editingAddress ? "Update your delivery address details" : "Add a new delivery address"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="street">Street Address *</Label>
                    <Input
                      id="street"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      placeholder="Enter street address"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Enter city"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      placeholder="Enter state"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country *</Label>
                    <Input
                      id="country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      placeholder="Enter country"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">ZIP Code *</Label>
                    <Input
                      id="zipCode"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      placeholder="Enter ZIP code"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number *</Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      placeholder="Enter phone number"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deliveryInstructions">Delivery Instructions (Optional)</Label>
                  <Textarea
                    id="deliveryInstructions"
                    value={formData.deliveryInstructions}
                    onChange={(e) => setFormData({ ...formData, deliveryInstructions: e.target.value })}
                    placeholder="Any special delivery instructions?"
                    rows={3}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isDefault"
                    checked={formData.isDefault}
                    onCheckedChange={(checked) => setFormData({ ...formData, isDefault: checked as boolean })}
                  />
                  <Label htmlFor="isDefault" className="text-sm font-normal">
                    Set as default address
                  </Label>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSubmitting}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      'Save Address'
                    )}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      {loading ? (
        <Card>
          <CardContent className="p-12">
            <div className="flex items-center justify-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Loading addresses...</span>
            </div>
          </CardContent>
        </Card>
      ) : addresses.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {addresses.map((address, index) => {
            const addressDisplay = `${address.street}, ${address.city}, ${address.state}, ${address.country} ${address.zipCode}`.trim()
            
            return (
              <motion.div
                key={address._id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {address.isDefault && (
                              <span className="mr-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">Default</span>
                            )}
                            Delivery Address
                          </h3>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <p className="text-sm text-muted-foreground">{addressDisplay}</p>
                      <p className="text-sm text-muted-foreground">{address.phoneNumber}</p>
                      {address.deliveryInstructions && (
                        <p className="text-sm text-muted-foreground italic">Note: {address.deliveryInstructions}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEditAddress(address)} className="flex-1">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setAddressToDelete(address._id || "")
                          setShowDeleteModal(true)
                        }}
                        className="flex-1 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-12 text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No addresses saved</h3>
              <p className="text-muted-foreground mb-4">Add your first delivery address to get started.</p>
              <Button onClick={handleAddAddress} className="bg-primary hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                Add Address
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
      
      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setAddressToDelete(null)
        }}
        onConfirm={handleDeleteAddress}
        title="Delete Address"
        description="Are you sure you want to delete this delivery address? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  )
}
