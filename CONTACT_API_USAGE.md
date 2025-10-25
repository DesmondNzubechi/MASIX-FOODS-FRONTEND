# Contact API Usage

This document describes how to use the contact API endpoints in the Masix Foods frontend application.

## API Endpoint

**POST** `/api/v1/contact` - Submit a contact form

## Request Structure

The contact form submission requires the following data structure:

```typescript
interface ContactCreate {
  name: string           // Required: User's full name
  email: string          // Required: User's email address
  phone: string          // Required: User's phone number
  subject: string        // Required: Brief description of the inquiry
  message: string        // Required: Detailed message
  category?: string      // Optional: Category of inquiry (default: 'general')
  source?: string        // Optional: Source of the contact (default: 'website')
  ipAddress?: string     // Optional: User's IP address (auto-detected)
  userAgent?: string     // Optional: User's browser info (auto-detected)
}
```

## Available Categories

- `general` - General Inquiry (default)
- `support` - Technical Support
- `complaint` - Complaint
- `suggestion` - Suggestion
- `partnership` - Partnership Inquiry
- `other` - Other

## Available Sources

- `website` - Website contact form (default)
- `mobile` - Mobile app
- `api` - API integration

## Example Usage

### Frontend Implementation

```typescript
import { contactApi } from '@/lib/api/contact'
import { ContactCreate } from '@/lib/types/contact'

// Example contact form submission
const submitContact = async (formData: ContactCreate) => {
  try {
    const response = await contactApi.submitContact(formData)
    
    if (response.success) {
      console.log('Contact submitted successfully:', response.data)
      // Show success message to user
    } else {
      throw new Error(response.message || 'Failed to submit contact')
    }
  } catch (error) {
    console.error('Error submitting contact:', error)
    // Show error message to user
  }
}

// Example form data
const contactData: ContactCreate = {
  name: "John Doe",
  email: "john@example.com",
  phone: "+234 123 456 7890",
  subject: "Menu Inquiry",
  message: "I would like to know about your vegetarian options.",
  category: "general",
  source: "website"
}
```

### Backend Expected Data

The backend expects the following data structure:

```javascript
const contactData = {
  name: req.body.name,
  email: req.body.email,
  phone: req.body.phone,
  subject: req.body.subject, 
  message: req.body.message,
  category: req.body.category || 'general',
  source: req.body.source || 'website',
  ipAddress: req.ip || req.connection.remoteAddress,
  userAgent: req.get('User-Agent')
}
```

## Response Structure

### Success Response

```typescript
{
  status: "success",
  message: "Contact form submitted successfully",
  data: {
    contact: {
      _id: "contact_id",
      name: "John Doe",
      email: "john@example.com",
      phone: "+234 123 456 7890",
      subject: "Menu Inquiry",
      message: "I would like to know about your vegetarian options.",
      category: "general",
      source: "website",
      ipAddress: "192.168.1.1",
      userAgent: "Mozilla/5.0...",
      status: "pending",
      createdAt: "2024-01-01T00:00:00.000Z",
      updatedAt: "2024-01-01T00:00:00.000Z",
      __v: 0
    }
  }
}
```

### Error Response

```typescript
{
  status: "error",
  message: "Validation error or server error message"
}
```

## Form Validation

The frontend form includes the following validation:

- **Name**: Required, text input
- **Email**: Required, valid email format
- **Phone**: Required, text input (tel type)
- **Subject**: Required, text input
- **Message**: Required, textarea (minimum length)
- **Category**: Optional, dropdown selection
- **Source**: Auto-set to "website"

## UI Features

### Contact Form Features

- **Responsive Design**: Two-column layout on desktop, single column on mobile
- **Loading States**: Shows spinner and "Sending..." text during submission
- **Form Validation**: Client-side validation with required field indicators
- **Error Handling**: Toast notifications for success and error states
- **Form Reset**: Clears form after successful submission

### Form Layout

```
┌─────────────────────────────────────────────────────────┐
│ Name *                    │ Email *                    │
├─────────────────────────────────────────────────────────┤
│ Phone *                   │ Category                   │
├─────────────────────────────────────────────────────────┤
│ Subject *                                              │
├─────────────────────────────────────────────────────────┤
│ Message *                                              │
│ (6 rows textarea)                                      │
├─────────────────────────────────────────────────────────┤
│ [Send Message] (with loading state)                   │
└─────────────────────────────────────────────────────────┘
```

## Error Handling

The contact API includes comprehensive error handling:

1. **Network Errors**: Connection issues, timeouts
2. **Validation Errors**: Missing required fields, invalid email format
3. **Server Errors**: Backend processing errors
4. **Response Errors**: Invalid response format

All errors are displayed to the user via toast notifications with appropriate messaging.

## Security Features

- **CSRF Protection**: Uses credentials: 'include' for cookie-based auth
- **Input Sanitization**: All inputs are properly validated
- **Rate Limiting**: Backend should implement rate limiting
- **IP Tracking**: User IP is automatically captured for security

## Integration Notes

- The contact form is integrated into the main contact page (`/contact`)
- Uses the same toast notification system as other parts of the app
- Follows the same design patterns and UI components
- Includes proper TypeScript typing for all data structures
- Implements proper loading states and error handling
