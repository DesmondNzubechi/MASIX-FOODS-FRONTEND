"use client"

import { motion } from "framer-motion"
import { Package, Heart, MapPin, User, ArrowRight, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const stats = [
  {
    title: "Total Orders",
    value: "24",
    icon: Package,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Favorite Meals",
    value: "12",
    icon: Heart,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    title: "Saved Addresses",
    value: "3",
    icon: MapPin,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
]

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

const recentOrders = [
  {
    id: "ORD-2024-001",
    items: "Jollof Rice, Chicken Soup",
    total: 4500,
    date: "2024-01-15",
    status: "delivered",
  },
  {
    id: "ORD-2024-002",
    items: "Fried Rice, Vegetable Soup",
    total: 3800,
    date: "2024-01-18",
    status: "in-progress",
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, John!</h1>
        <p className="text-muted-foreground">Here's what's happening with your account today.</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {stats.map((stat, index) => {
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
          <h2 className="text-xl font-semibold text-foreground">Recent Orders</h2>
          <Link href="/dashboard/orders">
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="space-y-4">
          {recentOrders.map((order) => (
            <Card key={order.id}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-foreground">{order.id}</h3>
                      {order.status === "delivered" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          <CheckCircle className="h-3 w-3" />
                          Delivered
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          <Clock className="h-3 w-3" />
                          In Progress
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{order.items}</p>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-lg font-bold text-foreground">₦{order.total.toLocaleString()}</p>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
