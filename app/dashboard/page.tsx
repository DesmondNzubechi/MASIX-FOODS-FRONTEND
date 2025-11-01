"use client"

import { motion } from "framer-motion"
import { Package, Heart, MapPin, User, ArrowRight, Clock, CheckCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { useFavorites } from "@/lib/favorites-context"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { orderApi } from "@/lib/api/order"
import { Order } from "@/lib/types/order"

const shortcuts = [
  {
    title: "My Orders",
    description: "View your current and past orders",
    href: "/dashboard/orders",
    icon: Package,
    color: "text-primary",
  },
  {
    title: "Profile",
    description: "Update your personal information",
    href: "/dashboard/profile",
    icon: User,
    color: "text-accent",
  },
  {
    title: "Addresses",
    description: "Manage delivery addresses",
    href: "/dashboard/addresses",
    icon: MapPin,
    color: "text-chart-2",
  },
  {
    title: "Favorites",
    description: "Your saved meals",
    href: "/dashboard/favorites",
    icon: Heart,
    color: "text-chart-4",
  },
]

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const { totalFavorites } = useFavorites()
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [ordersLoading, setOrdersLoading] = useState(true)

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, isLoading, router])

  // Fetch orders when authenticated
  useEffect(() => {
    const fetchOrders = async () => {
      if (isAuthenticated) {
        try {
          setOrdersLoading(true)
          const response = await orderApi.getMyOrders()
          if (response.data?.orders) {
            setOrders(response.data.orders)
          }
        } catch (error) {
          console.error('Error fetching orders:', error)
        } finally {
          setOrdersLoading(false)
        }
      }
    }

    fetchOrders()
  }, [isAuthenticated])

  // Get recent orders (last 2)
  const recentOrders = orders.slice(0, 2)
  const totalOrders = orders.length

  // Dynamic stats based on user data
  const getStats = (user: any) => [
    {
      title: "Total Orders",
      value: ordersLoading ? "..." : totalOrders.toString(),
      icon: Package,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Favorite Meals",
      value: totalFavorites.toString(),
      icon: Heart,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Account Status",
      value: user?.isEmailVerified ? "Verified" : "Pending",
      icon: user?.isEmailVerified ? CheckCircle : Clock,
      color: user?.isEmailVerified ? "text-green-600" : "text-yellow-600",
      bgColor: user?.isEmailVerified ? "bg-green-100" : "bg-yellow-100",
    },
  ]

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  // Don't render anything if not authenticated (will redirect)
  if (!isAuthenticated) {
    return null
  }

  // Get user's first name for greeting
  const firstName = user?.fullName?.split(' ')[0] || 'User'
  const currentHour = new Date().getHours()
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {greeting}, {firstName}!
        </h1>
        <p className="text-muted-foreground">
          Welcome back to your Masix Foods dashboard. Here's what's happening with your account today.
        </p>
      </motion.div>

      {/* Email Verification Alert */}
      {user && !user.isEmailVerified && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.03 }}
        >
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-yellow-800 mb-1">Email Verification Required</h3>
                  <p className="text-yellow-700 text-sm mb-3">
                    Please verify your email address to access all features and receive order updates.
                  </p>
                  <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700 text-white">
                    Resend Verification Email
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* User Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-foreground">{user?.fullName}</h2>
                <p className="text-muted-foreground">{user?.email}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    user?.isEmailVerified 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {user?.isEmailVerified ? (
                      <>
                        <CheckCircle className="h-3 w-3" />
                        Email Verified
                      </>
                    ) : (
                      <>
                        <Clock className="h-3 w-3" />
                        Email Pending
                      </>
                    )}
                  </span>
                  {user?.role === 'admin' && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                      <User className="h-3 w-3" />
                      Admin
                    </span>
                  )}
                </div>
              </div>
              <Link href="/dashboard/profile">
                <Button variant="outline" size="sm">
                  Edit Profile
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {getStats(user).map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </motion.div>

      {/* Shortcuts Grid */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shortcuts.map((shortcut, index) => {
            const Icon = shortcut.icon
            return (
              <Link key={index} href={shortcut.href}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="bg-secondary p-3 rounded-lg">
                          <Icon className={`h-6 w-6 ${shortcut.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">{shortcut.title}</h3>
                          <p className="text-sm text-muted-foreground">{shortcut.description}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </motion.div>

      {/* Recent Orders */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">
            {firstName}'s Recent Orders
          </h2>
          <Link href="/dashboard/orders">
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        {ordersLoading ? (
          <Card>
            <CardContent className="p-12">
              <div className="flex items-center justify-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Loading recent orders...</span>
              </div>
            </CardContent>
          </Card>
        ) : recentOrders.length > 0 ? (
          <div className="space-y-4">
            {recentOrders.map((order) => {
              const formatDate = (dateString: string) => {
                return new Date(dateString).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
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
                  case 'pending':
                    return { 
                      color: "bg-yellow-100 text-yellow-700", 
                      icon: Clock, 
                      text: 'Pending' 
                    }
                  case 'confirmed':
                  case 'preparing':
                  case 'ready':
                    return { 
                      color: "bg-blue-100 text-blue-700", 
                      icon: Clock, 
                      text: status.charAt(0).toUpperCase() + status.slice(1) 
                    }
                  case 'cancelled':
                    return { 
                      color: "bg-red-100 text-red-700", 
                      icon: Clock, 
                      text: 'Cancelled' 
                    }
                  default:
                    return { 
                      color: "bg-gray-100 text-gray-700", 
                      icon: Clock, 
                      text: status 
                    }
                }
              }

              const statusConfig = getStatusConfig(order.status)
              const StatusIcon = statusConfig.icon
              const orderItems = order.items.map(item => item.name).join(', ')

              return (
                <Card key={order._id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-foreground">#{order._id.slice(-8)}</h3>
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig.color}`}>
                            <StatusIcon className="h-3 w-3" />
                            {statusConfig.text}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{orderItems}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="text-lg font-bold text-foreground">₦{order.totalAmount.toLocaleString()}</p>
                        <Link href="/dashboard/orders">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No orders yet</h3>
              <p className="text-muted-foreground mb-4">Your recent orders will appear here.</p>
              <Link href="/menu">
                <Button className="bg-primary hover:bg-primary/90">Start Ordering</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  )
}
