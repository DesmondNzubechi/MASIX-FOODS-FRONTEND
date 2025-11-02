"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { 
  Star, 
  MessageSquare, 
  User, 
  Calendar, 
  Filter, 
  Search, 
  CheckCircle, 
  XCircle, 
  Clock,
  Loader2,
  MoreHorizontal
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { reviewApi } from "@/lib/api/review"
import { Review, ReviewFilters } from "@/lib/types/review"
import { useToast } from "@/hooks/use-toast"
import { ConfirmationModal } from "@/components/ui/confirmation-modal"
import { ReviewCardSkeleton } from "@/components/ui/skeletons"

const statusConfig = {
  pending: { color: "bg-yellow-100 text-yellow-700", icon: Clock, text: "Pending" },
  approved: { color: "bg-green-100 text-green-700", icon: CheckCircle, text: "Approved" },
  rejected: { color: "bg-red-100 text-red-700", icon: XCircle, text: "Rejected" },
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null)
  const [showStatusModal, setShowStatusModal] = useState(false)
  const [selectedReview, setSelectedReview] = useState<Review | null>(null)
  const [newStatus, setNewStatus] = useState<'approved' | 'rejected'>('approved')
  const { toast } = useToast()

  useEffect(() => {
    fetchReviews()
  }, [currentPage, statusFilter])

  const fetchReviews = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const filters: ReviewFilters = {
        page: currentPage,
        limit: 10,
        ...(statusFilter !== 'all' && { status: statusFilter as any }),
      }
      
      const response = await reviewApi.getAllReviews(filters)
      
      if (response.success && response.data) {
        setReviews(response.data.reviews)
        setTotalPages(response.pagination?.totalPages || 1)
        setTotalItems(response.pagination?.totalItems || 0)
      } else {
        throw new Error(response.message || 'Failed to fetch reviews')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch reviews'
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

  const handleStatusUpdate = async (reviewId: string, status: 'approved' | 'rejected') => {
    try {
      setUpdatingStatus(reviewId)
      await reviewApi.updateReviewStatus(reviewId, { status })
      await fetchReviews() // Refresh reviews
      setShowStatusModal(false)
      toast({
        title: "Status updated",
        description: `Review ${status} successfully`,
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

  const handleStatusChange = (review: Review, status: 'approved' | 'rejected') => {
    setSelectedReview(review)
    setNewStatus(status)
    setShowStatusModal(true)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getStatusInfo = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
  }

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch = 
      (typeof review.user === 'object' ? review.user.fullName : 'Unknown User')
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      (typeof review.menuItem === 'object' ? review.menuItem.name : 'Unknown Item')
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesSearch
  })

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary/30">
        <div className="container mx-auto px-4 py-8">
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <ReviewCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={fetchReviews}>Try Again</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-primary mb-2">Reviews Management</h1>
            <p className="text-muted-foreground">
              Manage customer reviews and ratings for menu items
            </p>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search reviews..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="w-full md:w-48">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reviews List */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl">Reviews ({totalItems})</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>Page {currentPage} of {totalPages}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {filteredReviews.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No reviews found</h3>
                  <p className="text-muted-foreground">
                    {searchQuery || statusFilter !== 'all' 
                      ? 'Try adjusting your filters' 
                      : 'No reviews have been submitted yet'
                    }
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredReviews.map((review) => {
                    const statusInfo = getStatusInfo(review.status)
                    const StatusIcon = statusInfo.icon
                    const user = typeof review.user === 'object' ? review.user : null
                    const menuItem = typeof review.menuItem === 'object' ? review.menuItem : null

                    return (
                      <motion.div
                        key={review._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card className="hover:shadow-md transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                  <div className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    <span className="font-semibold">
                                      {user?.fullName || 'Unknown User'}
                                    </span>
                                  </div>
                                  <Badge className={statusInfo.color}>
                                    <StatusIcon className="h-3 w-3 mr-1" />
                                    {statusInfo.text}
                                  </Badge>
                                </div>

                                <div className="mb-3">
                                  <div className="flex items-center gap-2 mb-2">
                                    <span className="text-sm text-muted-foreground">Rating:</span>
                                    <div className="flex items-center gap-1">
                                      {renderStars(review.rating)}
                                    </div>
                                    <span className="text-sm font-medium">({review.rating}/5)</span>
                                  </div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <span className="text-sm text-muted-foreground">Item:</span>
                                    <span className="font-medium">
                                      {menuItem?.name || 'Unknown Item'}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                      (₦{menuItem?.price?.toLocaleString() || 'N/A'})
                                    </span>
                                  </div>
                                </div>

                                <div className="mb-3">
                                  <p className="text-sm text-muted-foreground mb-1">Comment:</p>
                                  <p className="text-sm leading-relaxed">{review.comment}</p>
                                </div>

                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="h-3 w-3" />
                                    {formatDate(review.createdAt)}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 ml-4">
                                {review.status === 'pending' && (
                                  <>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleStatusChange(review, 'approved')}
                                      disabled={updatingStatus === review._id}
                                      className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                    >
                                      {updatingStatus === review._id ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                      ) : (
                                        'Approve'
                                      )}
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleStatusChange(review, 'rejected')}
                                      disabled={updatingStatus === review._id}
                                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                    >
                                      Reject
                                    </Button>
                                  </>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-6">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <ConfirmationModal
        isOpen={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        onConfirm={() => selectedReview && handleStatusUpdate(selectedReview._id, newStatus)}
        title={`${newStatus === 'approved' ? 'Approve' : 'Reject'} Review`}
        description={`Are you sure you want to ${newStatus} this review? This action will ${newStatus === 'approved' ? 'make it visible to customers' : 'hide it from customers'}.`}
        confirmText={newStatus === 'approved' ? 'Approve' : 'Reject'}
        cancelText="Cancel"
        variant={newStatus === 'approved' ? 'default' : 'destructive'}
        isLoading={updatingStatus === selectedReview?._id}
      />
    </div>
  )
}