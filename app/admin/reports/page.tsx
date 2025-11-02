"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Download, Calendar, Filter, TrendingUp, Users, ShoppingBag, Package, BarChart3 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart as RechartsPieChart, 
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts"
import { adminApi } from "@/lib/api/admin"
import { 
  MonthlySales, 
  TopMenuItem, 
  SalesByCategory, 
  CustomerDemographics, 
  InventoryStatus 
} from "@/lib/types/admin"
import { Loader2 } from "lucide-react"
import { ChartSkeleton, StatsCardSkeleton, PageHeaderSkeleton } from "@/components/ui/skeletons"

// Helper function to format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
  }).format(amount)
}

// Color palette for charts
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D']

export default function AdminReports() {
  const [monthlySales, setMonthlySales] = useState<MonthlySales[]>([])
  const [topMenuItems, setTopMenuItems] = useState<TopMenuItem[]>([])
  const [salesByCategory, setSalesByCategory] = useState<SalesByCategory[]>([])
  const [customerDemographics, setCustomerDemographics] = useState<CustomerDemographics | null>(null)
  const [inventoryStatus, setInventoryStatus] = useState<InventoryStatus[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedPeriod, setSelectedPeriod] = useState("all")

  useEffect(() => {
    const fetchAllReports = async () => {
      try {
        setLoading(true)
        
        // Fetch all reports in parallel
        const [
          monthlySalesRes,
          topMenuItemsRes,
          salesByCategoryRes,
          customerDemographicsRes,
          inventoryStatusRes
        ] = await Promise.all([
          adminApi.getMonthlySales(),
          adminApi.getTopMenuItems(),
          adminApi.getSalesByCategory(),
          adminApi.getCustomerDemographics(),
          adminApi.getInventoryStatus()
        ])

        if (monthlySalesRes.status === "success") setMonthlySales(monthlySalesRes.data)
        if (topMenuItemsRes.status === "success") setTopMenuItems(topMenuItemsRes.data)
        if (salesByCategoryRes.status === "success") setSalesByCategory(salesByCategoryRes.data)
        if (customerDemographicsRes.status === "success") setCustomerDemographics(customerDemographicsRes.data)
        if (inventoryStatusRes.status === "success") setInventoryStatus(inventoryStatusRes.data)

      } catch (err) {
        console.error('Error fetching reports data:', err)
        setError(err instanceof Error ? err.message : 'Failed to load reports data')
      } finally {
        setLoading(false)
      }
    }

    fetchAllReports()
  }, [])

  if (loading) {
    return (
      <div className="space-y-8">
        <PageHeaderSkeleton />
        <div className="grid gap-6 lg:grid-cols-3">
          <ChartSkeleton />
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-center">
          <p className="text-red-600 mb-4">Failed to load reports data</p>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    )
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

  // Prepare data for charts
  const monthlySalesData = Array.isArray(monthlySales) ? monthlySales.map(item => ({
    month: item.month,
    sales: item.totalSales,
    orders: item.orderCount,
  })) : []

  const salesByCategoryData = Array.isArray(salesByCategory) ? salesByCategory.map(item => ({
    name: item.category,
    value: item.totalSales,
    orders: item.orderCount,
    percentage: item.percentage,
  })) : []

  const topMenuItemsData = Array.isArray(topMenuItems) ? topMenuItems.slice(0, 10).map(item => ({
    name: item.name,
    sold: item.totalSold,
    revenue: item.totalRevenue,
  })) : []

  const handleExportReport = (type: string) => {
    // This would typically generate and download a PDF or CSV report
    console.log(`Exporting ${type} report...`)
    // Implementation would depend on your backend's export functionality
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Detailed Reports</h1>
          <p className="text-muted-foreground mt-1">Comprehensive analytics and performance insights</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => handleExportReport('summary')}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {formatCurrency(Array.isArray(salesByCategory) ? salesByCategory.reduce((sum, item) => sum + item.totalSales, 0) : 0)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">All time</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
              <ShoppingBag className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {Array.isArray(salesByCategory) ? salesByCategory.reduce((sum, item) => sum + item.orderCount, 0) : 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Customers</CardTitle>
              <Users className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {customerDemographics?.totalCustomers || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {customerDemographics?.newCustomers || 0} new customers
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Menu Items</CardTitle>
              <Package className="h-5 w-5 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {Array.isArray(inventoryStatus) ? inventoryStatus.reduce((sum, item) => sum + item.totalMenuItems, 0) : 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Monthly Sales Trend */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Monthly Sales Trend
                </CardTitle>
                <CardDescription>Sales performance over time</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleExportReport('monthly-sales')}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={monthlySalesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value, name) => [
                    name === 'sales' ? formatCurrency(Number(value)) : value,
                    name === 'sales' ? 'Sales' : 'Orders'
                  ]}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="hsl(var(--accent))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--accent))", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Sales by Category */}
      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Sales by Category</CardTitle>
                  <CardDescription>Revenue distribution across menu categories</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleExportReport('sales-by-category')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={salesByCategoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name} (${percentage}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {salesByCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value) => formatCurrency(Number(value))}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Category Performance</CardTitle>
                  <CardDescription>Detailed breakdown by category</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleExportReport('category-performance')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.isArray(salesByCategory) && salesByCategory.map((category, index) => (
                  <div key={category.category} className="p-4 rounded-lg border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <h4 className="font-medium text-foreground">{category.category}</h4>
                      </div>
                      <Badge variant="outline">{category.percentage}%</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Revenue</p>
                        <p className="font-semibold text-foreground">{formatCurrency(category.totalSales)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Orders</p>
                        <p className="font-semibold text-foreground">{category.orderCount}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Top Menu Items & Customer Demographics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Top Performing Menu Items</CardTitle>
                  <CardDescription>Best selling items by revenue</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleExportReport('top-menu-items')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.isArray(topMenuItems) && topMenuItems.slice(0, 10).map((item, index) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.totalSold} units sold</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">{formatCurrency(item.totalRevenue)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Customer Demographics</CardTitle>
                  <CardDescription>Customer insights and distribution</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleExportReport('customer-demographics')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {customerDemographics && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <p className="text-sm text-muted-foreground">Total Customers</p>
                      <p className="text-xl font-bold text-foreground">{customerDemographics.totalCustomers}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <p className="text-sm text-muted-foreground">New Customers</p>
                      <p className="text-xl font-bold text-foreground">{customerDemographics.newCustomers}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <p className="text-sm text-muted-foreground">Returning Customers</p>
                      <p className="text-xl font-bold text-foreground">{customerDemographics.returningCustomers}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <p className="text-sm text-muted-foreground">Avg Order Value</p>
                      <p className="text-xl font-bold text-foreground">{formatCurrency(customerDemographics.averageOrderValue)}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-foreground mb-3">Top Cities</h4>
                    <div className="space-y-2">
                      {customerDemographics.topCities && Array.isArray(customerDemographics.topCities) && customerDemographics.topCities.map((city, index) => (
                        <div key={city.city} className="flex items-center justify-between p-2 rounded border border-border">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                              {index + 1}
                            </span>
                            <span className="text-sm text-foreground">{city.city}</span>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-foreground">{city.orderCount} orders</p>
                            <p className="text-xs text-muted-foreground">{formatCurrency(city.totalSales)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Inventory Status */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Inventory Status Report</CardTitle>
                <CardDescription>Stock levels and inventory management insights</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleExportReport('inventory-status')}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.isArray(inventoryStatus) && inventoryStatus.map((item) => (
                <div key={item.category} className="p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-foreground">{item.category}</h4>
                    <Badge variant="outline">{item.totalMenuItems} items</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-sm">
                    <div className="text-center p-2 rounded bg-green-50 dark:bg-green-950">
                      <p className="font-semibold text-green-600 dark:text-green-400">{item.averageStock}</p>
                      <p className="text-muted-foreground">Avg Stock</p>
                    </div>
                    <div className="text-center p-2 rounded bg-orange-50 dark:bg-orange-950">
                      <p className="font-semibold text-orange-600 dark:text-orange-400">{item.lowStock}</p>
                      <p className="text-muted-foreground">Low Stock</p>
                    </div>
                    <div className="text-center p-2 rounded bg-red-50 dark:bg-red-950">
                      <p className="font-semibold text-red-600 dark:text-red-400">{item.outOfStock}</p>
                      <p className="text-muted-foreground">Out of Stock</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}