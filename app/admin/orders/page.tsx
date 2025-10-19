"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Filter, Eye, CheckCircle, XCircle, Clock, Package } from "lucide-react"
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

const ordersData = [
  {
    id: "#ORD-1234",
    customer: "John Doe",
    email: "john@example.com",
    phone: "+234 801 234 5678",
    items: [
      { name: "Jollof Rice", quantity: 2, price: 15.0 },
      { name: "Grilled Chicken", quantity: 1, price: 12.0 },
    ],
    status: "Delivered",
    total: 42.0,
    date: "2024-01-15",
    address: "123 Main St, Lagos, Nigeria",
  },
  {
    id: "#ORD-1235",
    customer: "Jane Smith",
    email: "jane@example.com",
    phone: "+234 802 345 6789",
    items: [
      { name: "Fried Rice", quantity: 1, price: 18.0 },
      { name: "Plantain", quantity: 2, price: 5.0 },
    ],
    status: "Pending",
    total: 28.0,
    date: "2024-01-15",
    address: "456 Oak Ave, Abuja, Nigeria",
  },
  {
    id: "#ORD-1236",
    customer: "Mike Johnson",
    email: "mike@example.com",
    phone: "+234 803 456 7890",
    items: [
      { name: "Egusi Soup", quantity: 1, price: 25.0 },
      { name: "Pounded Yam", quantity: 1, price: 10.0 },
    ],
    status: "Processing",
    total: 35.0,
    date: "2024-01-14",
    address: "789 Pine Rd, Port Harcourt, Nigeria",
  },
  {
    id: "#ORD-1237",
    customer: "Sarah Williams",
    email: "sarah@example.com",
    phone: "+234 804 567 8901",
    items: [{ name: "Jollof Rice Combo", quantity: 1, price: 28.0 }],
    status: "Delivered",
    total: 28.0,
    date: "2024-01-14",
    address: "321 Elm St, Ibadan, Nigeria",
  },
  {
    id: "#ORD-1238",
    customer: "David Brown",
    email: "david@example.com",
    phone: "+234 805 678 9012",
    items: [{ name: "Chicken Soup", quantity: 2, price: 15.0 }],
    status: "Cancelled",
    total: 30.0,
    date: "2024-01-13",
    address: "654 Maple Dr, Kano, Nigeria",
  },
]

const statusConfig = {
  Pending: { color: "bg-yellow-100 text-yellow-700", icon: Clock },
  Processing: { color: "bg-blue-100 text-blue-700", icon: Package },
  Delivered: { color: "bg-green-100 text-green-700", icon: CheckCircle },
  Cancelled: { color: "bg-red-100 text-red-700", icon: XCircle },
}

export default function OrdersManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<(typeof ordersData)[0] | null>(null)

  const filteredOrders = ordersData.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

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
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Processing">Processing</SelectItem>
                <SelectItem value="Delivered">Delivered</SelectItem>
                <SelectItem value="Cancelled">Cancelled</SelectItem>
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
              const StatusIcon = statusConfig[order.status as keyof typeof statusConfig].icon
              return (
                <motion.div
                  key={order.id}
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
                        <p className="font-semibold text-foreground">{order.id}</p>
                        <Badge className={statusConfig[order.status as keyof typeof statusConfig].color}>
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">{order.items.map((item) => item.name).join(", ")}</p>
                      <p className="text-xs text-muted-foreground mt-1">{order.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 md:flex-shrink-0">
                    <p className="font-bold text-foreground text-lg">${order.total.toFixed(2)}</p>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Order Details - {order.id}</DialogTitle>
                          <DialogDescription>Complete information about this order</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6">
                          {/* Customer Info */}
                          <div>
                            <h3 className="font-semibold text-foreground mb-2">Customer Information</h3>
                            <div className="space-y-1 text-sm">
                              <p className="text-muted-foreground">
                                <span className="font-medium text-foreground">Name:</span> {order.customer}
                              </p>
                              <p className="text-muted-foreground">
                                <span className="font-medium text-foreground">Email:</span> {order.email}
                              </p>
                              <p className="text-muted-foreground">
                                <span className="font-medium text-foreground">Phone:</span> {order.phone}
                              </p>
                              <p className="text-muted-foreground">
                                <span className="font-medium text-foreground">Address:</span> {order.address}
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
                                  className="flex justify-between items-center p-3 bg-secondary rounded-lg"
                                >
                                  <div>
                                    <p className="font-medium text-foreground">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                                  </div>
                                  <p className="font-semibold text-foreground">
                                    ${(item.price * item.quantity).toFixed(2)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Order Summary */}
                          <div className="border-t pt-4">
                            <div className="flex justify-between items-center">
                              <p className="font-semibold text-foreground">Total Amount</p>
                              <p className="text-2xl font-bold text-primary">${order.total.toFixed(2)}</p>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex gap-2">
                            <Select defaultValue={order.status}>
                              <SelectTrigger className="flex-1">
                                <SelectValue placeholder="Update status" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Pending">Pending</SelectItem>
                                <SelectItem value="Processing">Processing</SelectItem>
                                <SelectItem value="Delivered">Delivered</SelectItem>
                                <SelectItem value="Cancelled">Cancelled</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button>Update Status</Button>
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
    </div>
  )
}
