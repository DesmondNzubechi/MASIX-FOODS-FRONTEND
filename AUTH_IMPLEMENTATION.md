# Authentication Implementation Guide

This document outlines the complete authentication system implementation for the Masix Foods frontend application.

## 🚀 Features Implemented

### Core Authentication
- ✅ User Registration with email verification
- ✅ User Login with JWT token management
- ✅ Email verification with verification codes
- ✅ Password reset functionality
- ✅ User profile management
- ✅ Google OAuth integration
- ✅ Authentication context for state management

### API Endpoints Integration

All endpoints are configured to use the base URL: `http://localhost:5000`

#### 1. User Registration
- **Endpoint**: `POST /api/v1/auth/register`
- **Flow**: Registration → Email Verification → Login
- **Page**: `/auth/signup`
- **Features**:
  - Form validation
  - Password confirmation
  - Automatic redirect to verification page
  - Error handling

#### 2. User Login
- **Endpoint**: `POST /api/v1/auth/login`
- **Page**: `/auth/login`
- **Features**:
  - JWT token storage
  - Automatic redirect to dashboard
  - Success messages for verified/reset users
  - Error handling

#### 3. Email Verification
- **Endpoint**: `PATCH /api/v1/auth/verifyEmail`
- **Page**: `/auth/verify-email`
- **Features**:
  - 6-digit verification code input
  - Resend verification code functionality
  - Automatic redirect to login after verification
  - Error handling

#### 4. Password Reset
- **Forgot Password**: `POST /api/v1/auth/forgotPassword`
- **Reset Password**: `PATCH /api/v1/auth/resetPassword/{token}`
- **Pages**: `/auth/forgot-password`, `/auth/reset-password/[token]`
- **Features**:
  - Email-based password reset
  - Token validation
  - New password confirmation
  - Success/error handling

#### 5. User Profile Management
- **Fetch User**: `GET /api/v1/auth/fetchMe`
- **Update Profile**: `PATCH /api/v1/auth/updateMe`
- **Change Password**: `PATCH /api/v1/auth/changePassword`
- **Page**: `/dashboard/profile`
- **Features**:
  - View and update personal information
  - Change password functionality
  - Email field disabled (cannot be changed)
  - Real-time form validation

#### 6. Google OAuth
- **Initiate OAuth**: `GET /api/v1/auth/google`
- **Callback**: `GET /api/v1/auth/google/callback`
- **Failure**: `GET /api/v1/auth/google/failure`
- **Pages**: `/auth/google/callback`, `/auth/google/failure`
- **Features**:
  - Google sign-in/sign-up integration
  - Callback handling
  - Error handling for failed authentication

#### 7. Additional Endpoints (Ready for Implementation)
- **Logout**: `POST /api/v1/auth/logout`
- **Make User Admin**: `PATCH /api/v1/auth/makeUserAdmin/{id}`
- **Link Google Account**: `POST /api/v1/auth/link-google`
- **Unlink Google Account**: `POST /api/v1/auth/unlink-google`

## 📁 File Structure

```
lib/
├── types/
│   └── auth.ts                 # TypeScript interfaces for auth data
├── api/
│   └── auth.ts                 # API service functions
└── auth-context.tsx            # React context for auth state

app/
├── auth/
│   ├── signup/page.tsx         # User registration
│   ├── login/page.tsx          # User login
│   ├── forgot-password/page.tsx # Password reset request
│   ├── verify-email/page.tsx   # Email verification
│   ├── reset-password/[token]/page.tsx # Password reset with token
│   └── google/
│       ├── callback/page.tsx   # Google OAuth callback
│       └── failure/page.tsx    # Google OAuth failure
└── dashboard/
    └── profile/page.tsx        # User profile management
```

## 🔧 Configuration

### Environment Variables
Make sure your backend server is running on `http://localhost:5000` or update the `BASE_URL` in `lib/api/auth.ts`.

### Authentication Context
The `AuthProvider` is configured in the root layout to provide authentication state throughout the application.

## 🎯 Usage Examples

### Registration Flow
1. User fills out registration form at `/auth/signup`
2. Form data is sent to `POST /api/v1/auth/register`
3. User is redirected to `/auth/verify-email?email=user@example.com`
4. User enters verification code
5. After verification, user is redirected to login page

### Login Flow
1. User enters credentials at `/auth/login`
2. Form data is sent to `POST /api/v1/auth/login`
3. JWT token is stored in localStorage
4. User is redirected to `/dashboard`

### Password Reset Flow
1. User requests password reset at `/auth/forgot-password`
2. Email is sent to `POST /api/v1/auth/forgotPassword`
3. User clicks link in email to `/auth/reset-password/[token]`
4. User enters new password
5. Password is updated via `PATCH /api/v1/auth/resetPassword/{token}`
6. User is redirected to login page

## 🛡️ Security Features

- JWT token management
- Password validation (minimum 6 characters)
- Email verification requirement
- Secure password reset with tokens
- Protected routes (dashboard requires authentication)
- Error handling for all API calls

## 🎨 UI/UX Features

- Loading states for all API calls
- Success/error messages
- Form validation
- Responsive design
- Smooth animations with Framer Motion
- Consistent styling with Tailwind CSS

## 📱 User Experience

- Seamless registration and verification flow
- Clear error messages and success notifications
- Intuitive navigation between auth pages
- Mobile-responsive design
- Loading indicators for better user feedback

## 🔄 State Management

The authentication state is managed using React Context (`AuthProvider`) which provides:
- Current user data
- Authentication status
- Login/logout functions
- Profile update functions
- Automatic token refresh

## 🚀 Next Steps

To complete the authentication system, consider implementing:
1. Token refresh mechanism
2. Protected route middleware
3. Admin role management
4. Google account linking/unlinking
5. Social login for other providers
6. Two-factor authentication
7. Session management

## 📝 Notes

- All API calls include proper error handling
- Forms include client-side validation
- Authentication state persists across page refreshes
- Google OAuth is configured but requires backend implementation
- All endpoints are ready for backend integration
