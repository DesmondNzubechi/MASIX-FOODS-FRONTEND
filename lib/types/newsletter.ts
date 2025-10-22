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
  firstName?: string;
  lastName?: string;
  status: 'active' | 'inactive';
  tags: string[];
  source: string;
  subscribedAt: string;
  lastEmailSent?: string;
}

export interface NewsletterSubscribersResponse {
  status: string;
  results: number;
  total: number;
  data: {
    subscribers: NewsletterSubscriber[];
  };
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
    campaign: {
      _id: string;
      subject: string;
      totalTargeted: number;
      emailsSent: number;
      emailsFailed: number;
      failedEmails: string[];
      successRate: number;
      sentAt: string;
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
