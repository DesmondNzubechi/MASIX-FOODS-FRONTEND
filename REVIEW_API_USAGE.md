# Review API Usage

This document describes how to use the review API endpoints in the Masix Foods frontend application.

## API Endpoints

### Public/User Endpoints

#### 1. Create Review
**POST** `/api/v1/reviews` - Submit a new review

**Authentication**: Required (JWT token via cookie or Authorization header)

**Request Body**:
```typescript
{
  "menuItemId": "string (required)",
  "rating": "number (required, 1-5)",
  "comment": "string (required, 10-1000 characters)"
}
```

**Response**:
```typescript
{
  "status": "success",
  "data": {
    "review": {
      "_id": "string",
      "user": "string",
      "menuItem": "string",
      "rating": 5,
      "comment": "Great food!",
      "status": "pending",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

#### 2. Get Reviews for Menu Item
**GET** `/api/v1/reviews/menu-item/{menuItemId}` - Get all reviews for a specific menu item

**Authentication**: Required

**Response**:
```typescript
{
  "status": "success",
  "results": 5,
  "data": {
    "reviews": [
      {
        "_id": "string",
        "user": {
          "_id": "string",
          "fullName": "John Doe",
          "email": "john@example.com"
        },
        "menuItem": {
          "_id": "string",
          "name": "Jollof Rice",
          "price": 1500
        },
        "rating": 5,
        "comment": "Excellent!",
        "status": "approved",
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

#### 3. Delete Review
**DELETE** `/api/v1/reviews/{reviewId}` - Delete a review

**Authentication**: Required

**Response**:
```typescript
{
  "status": "success",
  "message": "Review deleted successfully"
}
```

### Admin Only Endpoints

#### 4. Get Pending Reviews
**GET** `/api/v1/reviews/pending` - Get all pending reviews

**Authentication**: Required (Admin only)

**Response**:
```typescript
{
  "status": "success",
  "results": 3,
  "data": {
    "reviews": [
      {
        "_id": "string",
        "user": {
          "_id": "string",
          "fullName": "Jane Doe",
          "email": "jane@example.com"
        },
        "menuItem": {
          "_id": "string",
          "name": "Fried Rice",
          "price": 1200
        },
        "rating": 4,
        "comment": "Good food",
        "status": "pending",
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

#### 5. Get All Reviews (with filters)
**GET** `/api/v1/reviews/all?page=1&limit=10&status=approved&menuItemId=123&userId=456`

**Authentication**: Required (Admin only)

**Query Parameters**:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `status` (optional): Filter by status (pending, approved, rejected)
- `menuItemId` (optional): Filter by menu item
- `userId` (optional): Filter by user

**Response**:
```typescript
{
  "status": "success",
  "results": 25,
  "total": 100,
  "pagination": {
    "currentPage": 1,
    "totalPages": 10,
    "totalItems": 100,
    "itemsPerPage": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  },
  "data": {
    "reviews": [...]
  }
}
```

#### 6. Update Review Status
**PATCH** `/api/v1/reviews/{reviewId}/status` - Update review status

**Authentication**: Required (Admin only)

**Request Body**:
```typescript
{
  "status": "approved" // or "rejected"
}
```

**Response**:
```typescript
{
  "status": "success",
  "data": {
    "review": {
      "_id": "string",
      "status": "approved",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

## Frontend Implementation

### 1. Review Section Component

The `ReviewSection` component provides a complete review interface for menu items:

```typescript
import { ReviewSection } from '@/components/review-section'

<ReviewSection 
  menuItemId="menu_item_id" 
  menuItemName="Jollof Rice" 
/>
```

**Features**:
- Display existing reviews with ratings
- Interactive star rating system
- Review submission form
- Authentication check
- Character count validation (10-1000 characters)
- Loading states and error handling

### 2. Admin Reviews Management

The admin reviews page (`/admin/reviews`) provides comprehensive review management:

**Features**:
- View all reviews with pagination
- Filter by status (pending, approved, rejected)
- Search reviews by user name, menu item, or comment
- Approve/reject pending reviews
- Confirmation modals for status changes
- Real-time status updates

### 3. API Integration

```typescript
import { reviewApi } from '@/lib/api/review'

// Create a review
const createReview = async (reviewData: ReviewCreate) => {
  try {
    const response = await reviewApi.createReview(reviewData)
    if (response.success) {
      console.log('Review created:', response.data)
    }
  } catch (error) {
    console.error('Error creating review:', error)
  }
}

// Get reviews for menu item
const getReviews = async (menuItemId: string) => {
  try {
    const response = await reviewApi.getReviewsForMenuItem(menuItemId)
    if (response.success) {
      return response.data.reviews
    }
  } catch (error) {
    console.error('Error fetching reviews:', error)
  }
}

// Admin: Get all reviews with filters
const getAllReviews = async (filters: ReviewFilters) => {
  try {
    const response = await reviewApi.getAllReviews(filters)
    if (response.success) {
      return response.data
    }
  } catch (error) {
    console.error('Error fetching all reviews:', error)
  }
}
```

## Review Status Flow

1. **Pending**: New reviews start in pending status
2. **Approved**: Admin approves the review, making it visible to customers
3. **Rejected**: Admin rejects the review, hiding it from customers

## Validation Rules

### Frontend Validation
- **Rating**: Must be between 1-5 stars
- **Comment**: Must be between 10-1000 characters
- **Authentication**: User must be logged in to submit reviews
- **Menu Item**: Must be a valid menu item ID

### Backend Validation
- **Rating**: Number between 1-5
- **Comment**: String between 10-1000 characters
- **Menu Item**: Must exist in database
- **User**: Must be authenticated

## UI Components

### Review Display
- **Star Rating**: Visual representation of ratings (1-5 stars)
- **User Info**: Display user name and review date
- **Comment**: Full review text
- **Status Badge**: Visual indicator of review status (admin only)

### Review Form
- **Interactive Stars**: Click to select rating
- **Character Counter**: Shows current/max characters
- **Validation Messages**: Real-time feedback
- **Submit Button**: Disabled during submission

### Admin Interface
- **Filters**: Status, search, pagination
- **Bulk Actions**: Approve/reject multiple reviews
- **Status Updates**: Confirmation modals
- **Real-time Updates**: Refresh after actions

## Error Handling

The review system includes comprehensive error handling:

1. **Network Errors**: Connection issues, timeouts
2. **Validation Errors**: Invalid rating, comment length
3. **Authentication Errors**: User not logged in
4. **Permission Errors**: Admin-only actions
5. **Server Errors**: Backend processing errors

All errors are displayed to users via toast notifications with appropriate messaging.

## Security Features

- **Authentication Required**: All endpoints require valid JWT token
- **Admin Protection**: Admin-only endpoints check user role
- **Input Validation**: Both frontend and backend validation
- **Rate Limiting**: Backend should implement rate limiting
- **XSS Protection**: Input sanitization and output encoding

## Integration Notes

- Reviews are integrated into menu item pages
- Admin reviews page is accessible via `/admin/reviews`
- Uses the same toast notification system as other parts of the app
- Follows the same design patterns and UI components
- Includes proper TypeScript typing for all data structures
- Implements proper loading states and error handling
