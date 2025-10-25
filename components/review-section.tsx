"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Star, MessageSquare, User, Calendar, Plus, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { reviewApi } from "@/lib/api/review"
import { Review, ReviewCreate } from "@/lib/types/review"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/lib/auth-context"

interface ReviewSectionProps {
  menuItemId: string
  menuItemName: string
}

export function ReviewSection({ menuItemId, menuItemName }: ReviewSectionProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<ReviewCreate>({
    menuItemId,
    rating: 5,
    comment: ""
  })
  const { user, isAuthenticated } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    fetchReviews()
  }, [menuItemId])

  const fetchReviews = async () => {
    try {
      setLoading(true)
      const response = await reviewApi.getReviewsForMenuItem(menuItemId)
      
      if (response.status === 'success' && response.data) {
        // Only show approved reviews
        const approvedReviews = response.data.reviews.filter(
          review => review.status === 'approved'
        )
        setReviews(approvedReviews)
      }
    } catch (error) {
      console.error('Failed to fetch reviews:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please log in to submit a review",
        variant: "destructive",
      })
      return
    }

    if (formData.comment.length < 10) {
      toast({
        title: "Comment too short",
        description: "Please write at least 10 characters",
        variant: "destructive",
      })
      return
    }

    if (formData.comment.length > 1000) {
      toast({
        title: "Comment too long",
        description: "Please keep your comment under 1000 characters",
        variant: "destructive",
      })
      return
    }

    try {
      setSubmitting(true)
      const response = await reviewApi.createReview(formData)
       
      if (response.status === 'success') {
        toast({
          title: "Review submitted",
          description: "Your review has been submitted and is pending approval",
        })
        setFormData({
          menuItemId,
          rating: 5,
          comment: ""
        })
        setShowForm(false)
        // Refresh reviews to show the new one
        await fetchReviews()
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to submit review'
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleRatingChange = (rating: number) => {
    setFormData({ ...formData, rating })
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const renderStars = (rating: number, interactive = false, onRatingChange?: (rating: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <button
        key={i}
        type="button"
        onClick={() => interactive && onRatingChange && onRatingChange(i + 1)}
        disabled={!interactive}
        className={`h-5 w-5 ${
          i < rating 
            ? 'text-yellow-400 fill-current' 
            : 'text-gray-300'
        } ${interactive ? 'hover:text-yellow-400 cursor-pointer' : ''}`}
      >
        <Star className="h-full w-full" />
      </button>
    ))
  }

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0

  return (
    <div className="space-y-6">
      {/* Reviews Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Reviews ({reviews.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {reviews.length > 0 ? (
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {renderStars(Math.round(averageRating))}
                </div>
                <span className="text-lg font-semibold">
                  {averageRating.toFixed(1)}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}
              </span>
            </div>
          ) : (
            <p className="text-muted-foreground mb-4">No reviews yet</p>
          )}

          {/* Add Review Button */}
          <Button
            onClick={() => setShowForm(!showForm)}
            variant="outline"
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" />
            {showForm ? 'Cancel' : 'Write a Review'}
          </Button>
        </CardContent>
      </Card>

      {/* Review Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Write a Review</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="rating">Rating *</Label>
                  <div className="flex items-center gap-1 mt-2">
                    {renderStars(formData.rating, true, handleRatingChange)}
                    <span className="ml-2 text-sm text-muted-foreground">
                      ({formData.rating}/5)
                    </span>
                  </div>
                </div>

                <div>
                  <Label htmlFor="comment">Comment *</Label>
                  <Textarea
                    id="comment"
                    name="comment"
                    placeholder="Share your experience with this dish..."
                    value={formData.comment}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="mt-2"
                    minLength={10}
                    maxLength={1000}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Minimum 10 characters</span>
                    <span>{formData.comment.length}/1000</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    type="submit"
                    disabled={submitting || !isAuthenticated}
                    className="flex-1"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Review'
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                </div>

                {!isAuthenticated && (
                  <p className="text-sm text-muted-foreground">
                    Please log in to submit a review
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Reviews List */}
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span className="ml-2">Loading reviews...</span>
        </div>
      ) : reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((review) => {
            const user = typeof review.user === 'object' ? review.user : null
            
            return (
              <motion.div
                key={review._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">
                            {user?.fullName || 'Anonymous'}
                          </p>
                          <div className="flex items-center gap-1">
                            {renderStars(review.rating)}
                            <span className="text-xs text-muted-foreground ml-1">
                              ({review.rating}/5)
                            </span>
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(review.createdAt)}
                      </span>
                    </div>
                    
                    <p className="text-sm leading-relaxed">{review.comment}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-8 text-center">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No reviews yet</h3>
            <p className="text-muted-foreground">
              Be the first to review this dish!
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
