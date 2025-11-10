"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Clock, CheckCircle, XCircle, ChevronDown, ChevronUp, Loader2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { orderApi } from "@/lib/api/order"
import { Order } from "@/lib/types/order"
import { useToast } from "@/hooks/use-toast"
import { ConfirmationModal } from "@/components/ui/confirmation-modal"
import { OrderListSkeleton } from "@/components/ui/skeletons"

// Helper function to categorize orders
const categorizeOrders = (orders: Order[]) => {
  // Current orders include pending payment, pending, confirmed, preparing, and ready
  const currentStatuses = ['pending_payment', 'pending', 'confirmed', 'preparing', 'ready']
  // Past orders include delivered, picked_up, and cancelled
  const pastStatuses = ['delivered', 'picked_up', 'cancelled']
  
  return {
    current: orders.filter(order => currentStatuses.includes(order.status)),
    past: orders.filter(order => pastStatuses.includes(order.status))
  }
}

// Helper function to get customer info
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

function OrderCard({ order, isPast = false, onCancelOrder }: { 
  order: Order; 
  isPast?: boolean;
  onCancelOrder?: (orderId: string) => void;
}) {
  const [expanded, setExpanded] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const { toast } = useToast()

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'delivered':
      case 'picked_up':
        return { 
          color: "bg-green-100 text-green-700", 
          icon: CheckCircle, 
          text: status === 'delivered' ? 'Delivered' : 'Picked Up' 
        }
      case 'pending_payment':
        return { 
          color: "bg-yellow-100 text-yellow-700", 
          icon: Clock, 
          text: 'Pending Payment' 
        }
      case 'pending':
        return { 
          color: "bg-yellow-100 text-yellow-700", 
          icon: Clock, 
          text: 'Pending' 
        }
      case 'confirmed':
        return { 
          color: "bg-blue-100 text-blue-700", 
          icon: Clock, 
          text: 'Confirmed' 
        }
      case 'preparing':
        return { 
          color: "bg-orange-100 text-orange-700", 
          icon: Clock, 
          text: 'Preparing' 
        }
      case 'ready':
        return { 
          color: "bg-purple-100 text-purple-700", 
          icon: Clock, 
          text: 'Ready' 
        }
      case 'cancelled':
        return { 
          color: "bg-red-100 text-red-700", 
          icon: XCircle, 
          text: 'Cancelled' 
        }
      default:
        return { 
          color: "bg-gray-100 text-gray-700", 
          icon: Clock, 
          text: status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) 
        }
    }
  }

  const handleCancelOrder = async () => {
    if (!onCancelOrder) return
    
    setIsCancelling(true)
    try {
      await onCancelOrder(order._id)
      setShowCancelModal(false)
      toast({
        title: "Order cancelled",
        description: "Your order has been cancelled successfully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to cancel order. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsCancelling(false)
    }
  }

  const statusConfig = getStatusConfig(order.status)
  const StatusIcon = statusConfig.icon

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Order Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-foreground">#{order._id.slice(-8)}</h3>
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig.color}`}>
                  <StatusIcon className="h-3 w-3" />
                  {statusConfig.text}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Ordered on {formatDate(order.createdAt)}</p>
              <p className="text-sm text-muted-foreground mt-1">
                Status: {statusConfig.text}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-xl font-bold text-foreground">₦{order.totalAmount.toLocaleString()}</p>
            </div>
          </div>

          {/* Order Items Summary */}
          <div className="border-t pt-4">
            <p className="text-sm text-muted-foreground mb-2">
              {order.items.length} item{order.items.length > 1 ? "s" : ""}
            </p>
            {!expanded && (
              <div className="flex items-center gap-2 flex-wrap">
                {order.items.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    {item.menuItem.images && item.menuItem.images.length > 0 && (
                      <img
                        src={item.menuItem.images[0]}
                        alt={item.name}
                        className="w-8 h-8 rounded object-cover"
                      />
                    )}
                    <span className="text-sm text-foreground">
                      {item.name} ({item.quantity})
                    </span>
                  </div>
                ))}
                {order.items.length > 3 && (
                  <span className="text-sm text-muted-foreground">
                    +{order.items.length - 3} more
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Expanded Order Details */}
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t pt-4 space-y-3"
            >
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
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
                  <p className="font-medium text-foreground">₦{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
              <div className="border-t pt-3 flex justify-between items-center">
                <p className="font-semibold text-foreground">Total</p>
                <p className="font-bold text-lg text-foreground">₦{order.totalAmount.toLocaleString()}</p>
              </div>
            </motion.div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setExpanded(!expanded)} className="flex-1">
              {expanded ? (
                <>
                  Hide Details
                  <ChevronUp className="ml-2 h-4 w-4" />
                </>
              ) : (
                <>
                  View Details
                  <ChevronDown className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
            {!isPast && (order.status === 'pending' || order.status === 'pending_payment') && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShowCancelModal(true)}
                className="flex-1 bg-transparent text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Cancel Order
              </Button>
            )}
            {isPast && order.status === "delivered" && (
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                Reorder
              </Button>
            )}
          </div>
        </div>
      </CardContent>
      
      <ConfirmationModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onConfirm={handleCancelOrder}
        title="Cancel Order"
        description={`Are you sure you want to cancel order #${order._id.slice(-8)}? This action cannot be undone.`}
        confirmText="Cancel Order"
        cancelText="Keep Order"
        variant="destructive"
        isLoading={isCancelling}
      />
    </Card>
  )
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await orderApi.getMyOrders()
      
      // Handle response structure: response.data.orders
      if (response && response.data && response.data.orders) {
        setOrders(response.data.orders)
      } else if (response && response.data && Array.isArray(response.data)) {
        // Fallback: in case orders are directly in data array
        setOrders(response.data)
      } else if (response && Array.isArray(response.orders)) {
        // Fallback: in case orders are at root level
        setOrders(response.orders)
      } else {
        // No orders found
        setOrders([])
      }
    } catch (err) {
      console.error('Error fetching orders:', err)
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch orders'
      setError(errorMessage)
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      })
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  const handleCancelOrder = async (orderId: string) => {
    try {
      await orderApi.cancelOrder(orderId)
      // Refresh orders after cancellation
      await fetchOrders()
    } catch (err) {
      throw err // Re-throw to be handled by OrderCard
    }
  }

  const { current, past } = categorizeOrders(orders)

  if (loading) {
    return (
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Orders</h1>
          <p className="text-muted-foreground">Track and manage your orders</p>
        </motion.div>
        
        <OrderListSkeleton count={5} />
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Orders</h1>
          <p className="text-muted-foreground">Track and manage your orders</p>
        </motion.div>
        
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
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground mb-2">My Orders</h1>
        <p className="text-muted-foreground">Track and manage your orders</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Tabs defaultValue="current" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="current">Current Orders ({current.length})</TabsTrigger>
            <TabsTrigger value="past">Past Orders ({past.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-4 mt-6">
            {current.length > 0 ? (
              current.map((order) => (
                <OrderCard 
                  key={order._id} 
                  order={order} 
                  onCancelOrder={handleCancelOrder}
                />
              ))
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No current orders</h3>
                  <p className="text-muted-foreground">You don't have any active orders at the moment.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-4 mt-6">
            {past.length > 0 ? (
              past.map((order) => (
                <OrderCard 
                  key={order._id} 
                  order={order} 
                  isPast 
                />
              ))
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <CheckCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No past orders</h3>
                  <p className="text-muted-foreground">Your order history will appear here.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  )
}
