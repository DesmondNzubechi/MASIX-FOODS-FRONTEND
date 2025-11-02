// Newsletter Types
export interface NewsletterSubscription {
  email: string;
  firstName?: string;
  lastName?: string;
  source?: string;
}

export interface NewsletterSubscriptionResponse {
  status: string;
  message: string;
  data?: {
    subscriber: {
      _id: string;
      email: string;
      firstName?: string;
      lastName?: string;
      status: 'active' | 'inactive';
      tags: string[];
      source: string;
      subscribedAt: string;
      lastEmailSent?: string;
    };
  };
}

export interface NewsletterSubscriber {
  _id: string;
  email: string;
  isActive: boolean;
  subscribedAt: string;
  tags: string[];
  source: string;
  createdAt: string;
  updatedAt: string;
  fullName?: string;
  id?: string;
}

export interface NewsletterSubscribersResponse {
  status: string;
  message: string;
  data?: {
    data: {
      subscribers: NewsletterSubscriber[];
      total: number;
      page: number;
      limit: number;
    };
  };
  total?: number; // Legacy support
}

export interface BulkEmailRequest {
  subject: string;
  message: string;
  htmlContent?: string;
  tags?: string[];
  companyName?: string;
  companyWebsite?: string;
}

export interface BulkEmailResponse {
  status: string;
  message: string;
  data: {
    data: {
      totalSubscribers: number;
      emailsSent: number;
      emailsFailed: number;
      failedEmails: string[];
      success: boolean;
      message: string;
    };
  };
}

export interface BulkEmailResult {
  _id: string;
  subject: string;
  totalTargeted: number;
  emailsSent: number;
  emailsFailed: number;
  failedEmails: string[];
  successRate: number;
  sentAt: string;
}
