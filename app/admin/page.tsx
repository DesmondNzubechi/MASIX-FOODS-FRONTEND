"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { DollarSign, ShoppingBag, Users, TrendingUp, Package, Star, AlertTriangle, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { adminApi } from "@/lib/api/admin"
import { DashboardOverview, RecentOrder, LowStockMenuItem, PendingReview } from "@/lib/types/admin"
import { Loader2 } from "lucide-react"
import { DashboardOverviewSkeleton, OrderCardSkeleton } from "@/components/ui/skeletons"

// Helper function to format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
  }).format(amount)
}

// Helper function to format date
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function AdminOverview() {
  const [dashboardData, setDashboardData] = useState<DashboardOverview | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        const response = await adminApi.getDashboardOverview()
        if (response.status === "success") {
          setDashboardData(response.data)
        }
      } catch (err) {
        console.error('Error fetching dashboard data:', err)
        setError(err instanceof Error ? err.message : 'Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <DashboardOverviewSkeleton />
    )
  }

  if (error || !dashboardData) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-center">
          <p className="text-red-600 mb-4">Failed to load dashboard data</p>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    )
  }

  const statsData = [
    {
      title: "Today's Sales",
      value: formatCurrency(dashboardData.sales.today.total),
      change: `${dashboardData.sales.today.count} orders`,
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Weekly Sales",
      value: formatCurrency(dashboardData.sales.weekly.total),
      change: `${dashboardData.sales.weekly.count} orders`,
      icon: ShoppingBag,
      color: "text-blue-600",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(dashboardData.sales.total),
      change: "All time",
      icon: TrendingUp,
      color: "text-purple-600",
    },
    {
      title: "Low Stock Items",
      value: dashboardData.lowStockMenuItems.length.toString(),
      change: "Need attention",
      icon: AlertTriangle,
      color: "text-orange-600",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening with your restaurant today.</p>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {statsData.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div key={index} variants={itemVariants}>
              <Card>
                <CardHeader className="flex  flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    <span className="text-green-600 font-medium">{stat.change}</span>
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Additional Info Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Low Stock Items */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                Low Stock Items
              </CardTitle>
              <CardDescription>Items that need restocking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dashboardData.lowStockMenuItems.length > 0 ? (
                  dashboardData.lowStockMenuItems.map((item) => (
                    <div key={item._id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Stock: {item.stock} units</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{formatCurrency(item.price)}</p>
                        <Badge variant="destructive" className="text-xs">Low Stock</Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>All items are well stocked!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pending Reviews */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                Pending Reviews
              </CardTitle>
              <CardDescription>Reviews waiting for moderation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dashboardData.pendingReviews.length > 0 ? (
                  dashboardData.pendingReviews.map((review) => (
                    <div key={review._id} className="p-3 rounded-lg border border-border">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-foreground">{review.user.fullName}</p>
                          <p className="text-sm text-muted-foreground">{review.menuItem.name}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{review.comment}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{formatDate(review.createdAt)}</span>
                        <Badge variant="outline" className="text-xs">
                          <Clock className="h-3 w-3 mr-1" />
                          Pending
                        </Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Star className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No pending reviews!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Orders */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest orders from your customers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboardData.recentOrders.length > 0 ? (
                dashboardData.recentOrders.map((order) => (
                  <div
                    key={order._id}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors gap-3"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Package className="h-5 w-5 text-primary" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-foreground truncate">#{order._id.slice(-8)}</p>
                        <p className="text-sm text-muted-foreground truncate">
                          {order.user?.fullName || order.customerInfo?.fullName || 'Guest User'}
                        </p>
                        <div className="md:hidden text-xs text-muted-foreground mt-1">
                          {order.orderType} • {order.status}
                        </div>
                      </div>
                    </div>
                    <div className="hidden md:block text-sm text-muted-foreground max-w-xs truncate ml-4">
                      {order.orderType} • {order.status}
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
                      <Badge
                        variant={
                          order.status === "delivered" ? "default" :
                          order.status === "confirmed" ? "secondary" :
                          order.status === "processing" ? "outline" : "destructive"
                        }
                        className="text-xs"
                      >
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                      <div className="text-right">
                        <p className="font-semibold text-foreground whitespace-nowrap">{formatCurrency(order.totalAmount)}</p>
                        <p className="text-xs text-muted-foreground whitespace-nowrap">{formatDate(order.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No recent orders!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
