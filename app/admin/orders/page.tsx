"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Search, Filter, Eye, CheckCircle, XCircle, Clock, Package, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { orderApi } from "@/lib/api/order"
import { Order } from "@/lib/types/order"
import { useToast } from "@/hooks/use-toast"
import { ConfirmationModal } from "@/components/ui/confirmation-modal"

const statusConfig = {
  pending: { color: "bg-yellow-100 text-yellow-700", icon: Clock, text: "Pending" },
  confirmed: { color: "bg-blue-100 text-blue-700", icon: Clock, text: "Confirmed" },
  preparing: { color: "bg-orange-100 text-orange-700", icon: Package, text: "Preparing" },
  ready: { color: "bg-purple-100 text-purple-700", icon: Package, text: "Ready" },
  delivered: { color: "bg-green-100 text-green-700", icon: CheckCircle, text: "Delivered" },
  picked_up: { color: "bg-green-100 text-green-700", icon: CheckCircle, text: "Picked Up" },
  cancelled: { color: "bg-red-100 text-red-700", icon: XCircle, text: "Cancelled" },
}

export default function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null)
  const [showStatusModal, setShowStatusModal] = useState(false)
  const [newStatus, setNewStatus] = useState<string>("")
  const [orderToUpdate, setOrderToUpdate] = useState<string>("")
  const { toast } = useToast()

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await orderApi.getAllOrders()
      if (response.data?.orders) {
        setOrders(response.data.orders)
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch orders'
      setError(errorMessage)
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    try {
      setUpdatingStatus(orderId)
      await orderApi.updateOrderStatus(orderId, { status: newStatus as any })
      await fetchOrders() // Refresh orders
      setShowStatusModal(false)
      toast({
        title: "Status updated",
        description: `Order status updated to ${newStatus}`,
      })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update status'
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setUpdatingStatus(null)
    }
  }

  const handleStatusChange = (orderId: string, status: string) => {
    setOrderToUpdate(orderId)
    setNewStatus(status)
    setShowStatusModal(true)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getCustomerInfo = (order: Order) => {
    // Check if order has user info (authenticated user)
    if (order.user && order.user.fullName) {
      return {
        name: order.user.fullName,
        email: order.user.email || 'N/A',
        phone: order.user.phoneNumber || 'N/A'
      }
    }
    // Check if order has customerInfo (guest user)
    if (order.customerInfo && order.customerInfo.fullName) {
      return {
        name: order.customerInfo.fullName,
        email: order.customerInfo.email || 'N/A',
        phone: order.customerInfo.phoneNumber || 'N/A'
      }
    }
    return {
      name: 'Guest User',
      email: 'N/A',
      phone: 'N/A'
    }
  }

  const getDeliveryAddress = (order: Order) => {
    if (order.deliveryAddress) {
      return `${order.deliveryAddress.street}, ${order.deliveryAddress.city}, ${order.deliveryAddress.state}`
    }
    return 'Pickup Order'
  }

  const filteredOrders = orders.filter((order) => {
    const customerInfo = getCustomerInfo(order)
    const matchesSearch =
      order._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customerInfo.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Order Management</h1>
          <p className="text-muted-foreground mt-1">View and manage all customer orders</p>
        </div>
        
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Loading orders...</span>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Order Management</h1>
          <p className="text-muted-foreground mt-1">View and manage all customer orders</p>
        </div>
        
        <Card>
          <CardContent className="p-12 text-center">
            <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Error loading orders</h3>
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button onClick={fetchOrders}>Try Again</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Order Management</h1>
        <p className="text-muted-foreground mt-1">View and manage all customer orders</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by order ID or customer name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Orders</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="preparing">Preparing</SelectItem>
                <SelectItem value="ready">Ready</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="picked_up">Picked Up</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Orders ({filteredOrders.length})</CardTitle>
          <CardDescription>Manage and track all customer orders</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredOrders.map((order, index) => {
              const customerInfo = getCustomerInfo(order)
              const statusInfo = statusConfig[order.status as keyof typeof statusConfig]
              const StatusIcon = statusInfo.icon
              
              return (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors gap-4"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <StatusIcon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-foreground">#{order._id.slice(-8)}</p>
                        <Badge className={statusInfo.color}>
                          {statusInfo.text}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{customerInfo.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {order.items[0]?.menuItem.images && order.items[0].menuItem.images.length > 0 && (
                          <img
                            src={order.items[0].menuItem.images[0]}
                            alt={order.items[0].name}
                            className="w-6 h-6 rounded object-cover flex-shrink-0"
                          />
                        )}
                        <p className="text-sm text-muted-foreground">
                          {order.items.map((item) => item.name).join(", ")}
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{formatDate(order.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 md:flex-shrink-0">
                    <p className="font-bold text-foreground text-lg">₦{order.totalAmount.toLocaleString()}</p>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Order Details - #{order._id.slice(-8)}</DialogTitle>
                          <DialogDescription>Complete information about this order</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6">
                          {/* Customer Info */}
                          <div>
                            <h3 className="font-semibold text-foreground mb-2">Customer Information</h3>
                            <div className="space-y-1 text-sm">
                              <p className="text-muted-foreground">
                                <span className="font-medium text-foreground">Name:</span> {customerInfo.name}
                              </p>
                              <p className="text-muted-foreground">
                                <span className="font-medium text-foreground">Email:</span> {customerInfo.email}
                              </p>
                              <p className="text-muted-foreground">
                                <span className="font-medium text-foreground">Phone:</span> {customerInfo.phone}
                              </p>
                              <p className="text-muted-foreground">
                                <span className="font-medium text-foreground">Address:</span> {getDeliveryAddress(order)}
                              </p>
                              <p className="text-muted-foreground">
                                <span className="font-medium text-foreground">Order Type:</span> {order.orderType}
                              </p>
                              <p className="text-muted-foreground">
                                <span className="font-medium text-foreground">Status:</span> {statusInfo.text}
                              </p>
                            </div>
                          </div>

                          {/* Order Items */}
                          <div>
                            <h3 className="font-semibold text-foreground mb-2">Order Items</h3>
                            <div className="space-y-2">
                              {order.items.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-3 p-3 bg-secondary rounded-lg"
                                >
                                  {item.menuItem.images && item.menuItem.images.length > 0 && (
                                    <img
                                      src={item.menuItem.images[0]}
                                      alt={item.name}
                                      className="w-12 h-12 rounded object-cover flex-shrink-0"
                                    />
                                  )}
                                  <div className="flex-1">
                                    <p className="font-medium text-foreground">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                                    {item.specialInstructions && (
                                      <p className="text-xs text-muted-foreground italic">
                                        Note: {item.specialInstructions}
                                      </p>
                                    )}
                                  </div>
                                  <p className="font-semibold text-foreground">
                                    ₦{(item.price * item.quantity).toLocaleString()}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Order Summary */}
                          <div className="border-t pt-4">
                            <div className="flex justify-between items-center">
                              <p className="font-semibold text-foreground">Total Amount</p>
                              <p className="text-2xl font-bold text-primary">₦{order.totalAmount.toLocaleString()}</p>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex gap-2">
                            <Select 
                              defaultValue={order.status}
                              onValueChange={(value) => handleStatusChange(order._id, value)}
                              disabled={updatingStatus === order._id}
                            >
                              <SelectTrigger className="flex-1">
                                <SelectValue placeholder="Update status" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending_payment">Pending</SelectItem>
                                <SelectItem value="confirmed">Confirmed</SelectItem>
                                <SelectItem value="preparing">Preparing</SelectItem>
                                <SelectItem value="ready">Ready</SelectItem>
                                <SelectItem value="delivered">Delivered</SelectItem>
                                <SelectItem value="picked_up">Picked Up</SelectItem>
                                <SelectItem value="cancelled">Cancelled</SelectItem>
                              </SelectContent>
                            </Select>
                            {updatingStatus === order._id && (
                              <Button disabled>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Updating...
                              </Button>
                            )}
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>
      
      <ConfirmationModal
        isOpen={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        onConfirm={() => handleStatusUpdate(orderToUpdate, newStatus)}
        title="Update Order Status"
        description={`Are you sure you want to change the order status to "${newStatus}"? This action will notify the customer.`}
        confirmText="Update Status"
        cancelText="Cancel"
        variant="default"
        isLoading={updatingStatus === orderToUpdate}
      />
    </div>
  )
}
