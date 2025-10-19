"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Clock, CheckCircle, XCircle, ChevronDown, ChevronUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const currentOrders = [
  {
    id: "ORD-2024-005",
    items: [
      { name: "Jollof Rice", quantity: 2, price: 1500 },
      { name: "Chicken Soup", quantity: 1, price: 1500 },
    ],
    total: 4500,
    date: "2024-01-20",
    status: "in-progress",
    estimatedDelivery: "30-45 mins",
  },
  {
    id: "ORD-2024-004",
    items: [
      { name: "Fried Rice", quantity: 1, price: 1800 },
      { name: "Vegetable Soup", quantity: 1, price: 2000 },
    ],
    total: 3800,
    date: "2024-01-19",
    status: "preparing",
    estimatedDelivery: "45-60 mins",
  },
]

const pastOrders = [
  {
    id: "ORD-2024-003",
    items: [
      { name: "Egusi Soup", quantity: 2, price: 2200 },
      { name: "Ofada Rice", quantity: 1, price: 1600 },
    ],
    total: 6000,
    date: "2024-01-18",
    status: "delivered",
    deliveredAt: "2024-01-18 14:30",
  },
  {
    id: "ORD-2024-002",
    items: [
      { name: "Jollof Rice", quantity: 1, price: 1500 },
      { name: "Chicken Soup", quantity: 2, price: 1500 },
    ],
    total: 4500,
    date: "2024-01-15",
    status: "delivered",
    deliveredAt: "2024-01-15 19:15",
  },
  {
    id: "ORD-2024-001",
    items: [
      { name: "Fried Rice", quantity: 1, price: 1800 },
      { name: "Vegetable Soup", quantity: 1, price: 2000 },
    ],
    total: 3800,
    date: "2024-01-12",
    status: "cancelled",
    cancelledAt: "2024-01-12 12:00",
  },
]

function OrderCard({ order, isPast = false }: { order: any; isPast?: boolean }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Order Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-foreground">{order.id}</h3>
                {order.status === "delivered" && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    <CheckCircle className="h-3 w-3" />
                    Delivered
                  </span>
                )}
                {order.status === "in-progress" && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                    <Clock className="h-3 w-3" />
                    In Progress
                  </span>
                )}
                {order.status === "preparing" && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                    <Clock className="h-3 w-3" />
                    Preparing
                  </span>
                )}
                {order.status === "cancelled" && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                    <XCircle className="h-3 w-3" />
                    Cancelled
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">Ordered on {order.date}</p>
              {!isPast && order.estimatedDelivery && (
                <p className="text-sm text-primary font-medium mt-1">Est. delivery: {order.estimatedDelivery}</p>
              )}
              {isPast && order.deliveredAt && (
                <p className="text-sm text-muted-foreground mt-1">Delivered: {order.deliveredAt}</p>
              )}
              {isPast && order.cancelledAt && (
                <p className="text-sm text-muted-foreground mt-1">Cancelled: {order.cancelledAt}</p>
              )}
            </div>
            <div className="flex items-center gap-4">
              <p className="text-xl font-bold text-foreground">₦{order.total.toLocaleString()}</p>
            </div>
          </div>

          {/* Order Items Summary */}
          <div className="border-t pt-4">
            <p className="text-sm text-muted-foreground mb-2">
              {order.items.length} item{order.items.length > 1 ? "s" : ""}
            </p>
            {!expanded && (
              <p className="text-sm text-foreground">
                {order.items.map((item: any) => `${item.name} (${item.quantity})`).join(", ")}
              </p>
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
              {order.items.map((item: any, index: number) => (
                <div key={index} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-medium text-foreground">₦{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
              <div className="border-t pt-3 flex justify-between items-center">
                <p className="font-semibold text-foreground">Total</p>
                <p className="font-bold text-lg text-foreground">₦{order.total.toLocaleString()}</p>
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
            {!isPast && (
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                Track Order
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
    </Card>
  )
}

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground mb-2">My Orders</h1>
        <p className="text-muted-foreground">Track and manage your orders</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Tabs defaultValue="current" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="current">Current Orders</TabsTrigger>
            <TabsTrigger value="past">Past Orders</TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-4 mt-6">
            {currentOrders.length > 0 ? (
              currentOrders.map((order) => <OrderCard key={order.id} order={order} />)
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
            {pastOrders.length > 0 ? (
              pastOrders.map((order) => <OrderCard key={order.id} order={order} isPast />)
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
