"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Mail, Users, Send, TrendingUp, Filter, ChevronLeft, ChevronRight, Tag, Calendar, Eye, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { newsletterApi } from "@/lib/api/newsletter"
import { adminApi } from "@/lib/api/admin"
import { NewsletterSubscriber, BulkEmailRequest, BulkEmailResult } from "@/lib/types/newsletter"
import { AdminUser } from "@/lib/types/admin"
import { useToast } from "@/hooks/use-toast"

// Helper function to format date
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Helper function to check if subscriber is a registered user
const isRegisteredUser = (subscriberEmail: string, users: AdminUser[]) => {
  return users.some(user => user.email.toLowerCase() === subscriberEmail.toLowerCase())
}

export default function NewsletterManagement() {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([])
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalSubscribers, setTotalSubscribers] = useState(0)
  const [tagsFilter, setTagsFilter] = useState("")
  
  // Bulk email form state
  const [emailForm, setEmailForm] = useState<BulkEmailRequest>({
    subject: "",
    message: "",
    htmlContent: "",
    tags: [],
    companyName: "Masix Foods",
    companyWebsite: "https://masixfoods.com",
  })
  const [isSendingEmail, setIsSendingEmail] = useState(false)
  const [emailResult, setEmailResult] = useState<BulkEmailResult | null>(null)
  
  const { toast } = useToast()
  const subscribersPerPage = 50

  useEffect(() => {
    fetchSubscribers()
    fetchUsers()
  }, [currentPage, tagsFilter])

  const fetchSubscribers = async () => {
    try {
      setLoading(true)
      const tagsParam = tagsFilter.trim() || undefined
      const response = await newsletterApi.getAllSubscribers(currentPage, subscribersPerPage, tagsParam)
      if (response.status === "success" && response.data) {
        setSubscribers(response.data.subscribers)
        setTotalSubscribers(response.total)
        setTotalPages(Math.ceil(response.total / subscribersPerPage))
      }
    } catch (err) {
      console.error('Error fetching subscribers:', err)
      setError(err instanceof Error ? err.message : 'Failed to load subscribers')
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const response = await adminApi.getAllUsers(1, 100) // Fetch first 100 users
      if (response.status === "success" && response.data) {
        setUsers(response.data.users)
      }
    } catch (err) {
      console.error('Error fetching users:', err)
      // Don't set error state for users fetch failure, just log it
    }
  }

  const handleSendBulkEmail = async () => {
    if (!emailForm.subject.trim() || !emailForm.message.trim()) {
      toast({
        title: "Required Fields",
        description: "Please fill in the subject and message fields.",
        variant: "destructive",
      })
      return
    }

    setIsSendingEmail(true)
    try {
      const response = await newsletterApi.sendBulkEmail(emailForm)
      if (response.status === "success" && response.data) {
        setEmailResult(response.data.campaign)
        toast({
          title: "Email Sent Successfully!",
          description: `Campaign sent to ${response.data.campaign.totalTargeted} subscribers.`,
        })
        // Reset form
        setEmailForm({
          subject: "",
          message: "",
          htmlContent: "",
          tags: [],
          companyName: "Masix Foods",
          companyWebsite: "https://masixfoods.com",
        })
      }
    } catch (err) {
      console.error('Error sending bulk email:', err)
      toast({
        title: "Failed to Send Email",
        description: err instanceof Error ? err.message : "Failed to send bulk email",
        variant: "destructive",
      })
    } finally {
      setIsSendingEmail(false)
    }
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

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading newsletter data...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-center">
          <p className="text-red-600 mb-4">Failed to load newsletter data</p>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Newsletter Management</h1>
        <p className="text-muted-foreground mt-1">Manage your newsletter campaigns and subscribers</p>
      </div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Subscribers</CardTitle>
              <Users className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{totalSubscribers}</div>
              <p className="text-xs text-muted-foreground mt-1">Newsletter subscribers</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Subscribers</CardTitle>
              <Mail className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {Array.isArray(subscribers) ? subscribers.filter(sub => sub.status === 'active').length : 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Currently active</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Recent Subscriptions</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {Array.isArray(subscribers) ? subscribers.filter(sub => {
                  const subDate = new Date(sub.subscribedAt)
                  const weekAgo = new Date()
                  weekAgo.setDate(weekAgo.getDate() - 7)
                  return subDate > weekAgo
                }).length : 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Last 7 days</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Registered Users</CardTitle>
              <Tag className="h-5 w-5 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{users.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Platform users</p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Bulk Email Composition */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Compose Bulk Email</CardTitle>
            <CardDescription>Create and send a newsletter to your subscribers</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="subject">Subject Line *</Label>
                <Input 
                  id="subject" 
                  placeholder="Enter newsletter subject"
                  value={emailForm.subject}
                  onChange={(e) => setEmailForm(prev => ({ ...prev, subject: e.target.value }))}
                  disabled={isSendingEmail}
                />
              </div>
              <div>
                <Label htmlFor="tags">Tags Filter (Optional)</Label>
                <Input 
                  id="tags" 
                  placeholder="vip, premium (comma-separated)"
                  value={emailForm.tags?.join(', ')}
                  onChange={(e) => setEmailForm(prev => ({ 
                    ...prev, 
                    tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                  }))}
                  disabled={isSendingEmail}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="message">Message Content *</Label>
              <Textarea 
                id="message" 
                placeholder="Write your newsletter content here..."
                rows={6}
                value={emailForm.message}
                onChange={(e) => setEmailForm(prev => ({ ...prev, message: e.target.value }))}
                disabled={isSendingEmail}
              />
            </div>
            <div>
              <Label htmlFor="htmlContent">HTML Content (Optional)</Label>
              <Textarea 
                id="htmlContent" 
                placeholder="HTML version of your newsletter..."
                rows={4}
                value={emailForm.htmlContent}
                onChange={(e) => setEmailForm(prev => ({ ...prev, htmlContent: e.target.value }))}
                disabled={isSendingEmail}
              />
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={handleSendBulkEmail}
                disabled={isSendingEmail || !emailForm.subject.trim() || !emailForm.message.trim()}
              >
                {isSendingEmail ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Newsletter
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Registered Users Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Registered Users ({Array.isArray(users) ? users.length : 0})</CardTitle>
                <CardDescription>Users registered on the platform with email addresses</CardDescription>
              </div>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                Platform Users
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Array.isArray(users) && users.slice(0, 10).map((user) => (
                <motion.div
                  key={user._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                      <span className="text-blue-600 dark:text-blue-400 font-semibold text-lg">
                        {user.fullName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-foreground">{user.fullName}</h3>
                        <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                          {user.role}
                        </Badge>
                        {user.isEmailVerified && (
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            Verified
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{user.email}</span>
                        {user.phoneNumber && (
                          <>
                            <span>•</span>
                            <span>{user.phoneNumber}</span>
                          </>
                        )}
                        <span>•</span>
                        <span>Joined: {formatDate(user.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {(!Array.isArray(users) || users.length === 0) && (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No registered users found</p>
                </div>
              )}
              
              {Array.isArray(users) && users.length > 10 && (
                <div className="text-center pt-4">
                  <p className="text-sm text-muted-foreground">
                    Showing first 10 of {users.length} registered users
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Email Campaign Result */}
      {emailResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                Campaign Results
              </CardTitle>
              <CardDescription>Email campaign sent successfully</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg bg-secondary/50">
                  <p className="text-2xl font-bold text-foreground">{emailResult.totalTargeted}</p>
                  <p className="text-sm text-muted-foreground">Targeted</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-950">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">{emailResult.emailsSent}</p>
                  <p className="text-sm text-muted-foreground">Sent</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-red-50 dark:bg-red-950">
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">{emailResult.emailsFailed}</p>
                  <p className="text-sm text-muted-foreground">Failed</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-950">
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{emailResult.successRate}%</p>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                </div>
              </div>
              {emailResult.failedEmails.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium text-foreground mb-2">Failed Emails:</h4>
                  <div className="text-sm text-muted-foreground">
                    {emailResult.failedEmails.join(', ')}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Subscribers List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Subscribers ({Array.isArray(subscribers) ? subscribers.length : 0})</CardTitle>
                <CardDescription>Manage your newsletter subscribers</CardDescription>
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Filter by tags"
                  value={tagsFilter}
                  onChange={(e) => setTagsFilter(e.target.value)}
                  className="w-40"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Array.isArray(subscribers) && subscribers.map((subscriber) => (
                <motion.div
                  key={subscriber._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold text-lg">
                        {subscriber.email.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-foreground">
                          {subscriber.firstName && subscriber.lastName 
                            ? `${subscriber.firstName} ${subscriber.lastName}`
                            : subscriber.email
                          }
                        </h3>
                        <Badge variant={subscriber.status === 'active' ? 'default' : 'secondary'}>
                          {subscriber.status}
                        </Badge>
                        {Array.isArray(users) && isRegisteredUser(subscriber.email, users) && (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            Registered User
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{subscriber.email}</span>
                        <span>•</span>
                        <span>Source: {subscriber.source}</span>
                        <span>•</span>
                        <span>Joined: {formatDate(subscriber.subscribedAt)}</span>
                      </div>
                      {subscriber.tags.length > 0 && (
                        <div className="flex gap-1 mt-2">
                          {subscriber.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {(!Array.isArray(subscribers) || subscribers.length === 0) && (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No subscribers found</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {((currentPage - 1) * subscribersPerPage) + 1} to {Math.min(currentPage * subscribersPerPage, totalSubscribers)} of {totalSubscribers} subscribers
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}