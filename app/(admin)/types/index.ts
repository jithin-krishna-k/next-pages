export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'suspended';
  lastLogin?: string;
  createdAt: string;
}

export interface Consultant {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  status: 'pending' | 'approved' | 'rejected' | 'active' | 'deactivated' | 'suspended' | 'banned';
  submittedAt?: string;
  lastActionAt?: string;
  timeInCurrentStatus?: number; // hours
  kycDocuments: string[];
  manager?: string;
  tags: string[];
  joinedDate: string;
  totalEarnings: number;
  payoutLocked: boolean;
  bio?: string;
  specializations: string[];
  hourlyRate?: number;
  rating: number;
  totalSessions: number;
  completedSessions: number;
  reviews: ConsultantReview[];
  earnings: EarningsData;
  payouts: PayoutData[];
  sessions: SessionData[];
}

export interface ConsultantReview {
  id: string;
  clientName: string;
  rating: number;
  comment: string;
  date: string;
  sessionId: string;
}

export interface EarningsData {
  thisMonth: number;
  lastMonth: number;
  total: number;
  pending: number;
  chartData: Array<{ month: string; amount: number }>;
}

export interface PayoutData {
  id: string;
  amount: number;
  date: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  method: string;
}

export interface SessionData {
  id: string;
  clientName: string;
  date: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show';
  earnings: number;
  rating?: number;
}

export interface Service {
  id: string;
  title: string;
  consultant: string;
  consultantId: string;
  price: number;
  status: 'pending' | 'approved' | 'rejected' | 'active' | 'inactive';
  submittedAt: string;
  description: string;
  category: string;
  attachments: string[];
  changeHistory: Array<{
    action: string;
    timestamp: string;
    actor: string;
    reason?: string;
  }>;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  consultantCount: number;
  serviceCount: number;
  isActive: boolean;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Record<string, boolean>;
  usersCount: number;
  isSystemRole: boolean;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  entity: string;
  entityId: string;
  details: Record<string, any>;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
  entityId?: string;
  entityType?: string;
}

export interface KPIData {
  label: string;
  value: number;
  change: number;
  changeType: 'positive' | 'negative' | 'neutral';
  sparkline?: number[];
}

export interface SupportTicket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  clientName: string;
  consultantName?: string;
  slaBreached: boolean;
  responseTime?: number; // hours
  messages: TicketMessage[];
}

export interface TicketMessage {
  id: string;
  content: string;
  timestamp: string;
  author: string;
  isInternal: boolean;
  attachments?: string[];
}

export interface Dispute {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'investigating' | 'resolved' | 'closed';
  amount: number;
  clientName: string;
  consultantName: string;
  sessionId: string;
  createdAt: string;
  resolution?: string;
  refundAmount?: number;
}

export interface Transaction {
  id: string;
  type: 'payment' | 'payout' | 'refund' | 'commission';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  date: string;
  clientName?: string;
  consultantName?: string;
  description: string;
}

export interface Settlement {
  id: string;
  consultantId: string;
  consultantName: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  requestedAt: string;
  processedAt?: string;
  method: string;
}

export interface RefundRequest {
  id: string;
  sessionId: string;
  clientName: string;
  consultantName: string;
  amount: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'processed';
  requestedAt: string;
  processedAt?: string;
}

export interface Settings {
  commissionPercentage: number;
  payoutCycle: 'weekly' | 'biweekly' | 'monthly';
  slaResponseTime: number;
  slaResolutionTime: number;
  minPayoutAmount: number;
  cancellationPolicy: string;
  refundPolicy: string;
  effectiveFrom?: string;
  version: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'suspended' | 'banned';
  joinedDate: string;
  lastLoginAt?: string;
  totalSpent: number;
  totalSessions: number;
  completedSessions: number;
  cancelledSessions: number;
  averageRating: number;
  preferredCategories: string[];
  location?: {
    city: string;
    country: string;
  };
  paymentMethods: PaymentMethod[];
  sessions: CustomerSession[];
  transactions: CustomerTransaction[];
  supportTickets: CustomerSupportTicket[];
  reviews: CustomerReview[];
  notes: CustomerNote[];
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'wallet' | 'bank_transfer';
  last4?: string;
  brand?: string;
  isDefault: boolean;
  expiryMonth?: number;
  expiryYear?: number;
  addedAt: string;
}

export interface CustomerSession {
  id: string;
  consultantId: string;
  consultantName: string;
  serviceTitle: string;
  scheduledAt: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show';
  amount: number;
  rating?: number;
  review?: string;
  cancelReason?: string;
}

export interface CustomerTransaction {
  id: string;
  type: 'payment' | 'refund' | 'credit';
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  date: string;
  description: string;
  sessionId?: string;
  paymentMethodId?: string;
}

export interface CustomerSupportTicket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
  resolvedAt?: string;
  category: 'payment' | 'session' | 'technical' | 'general';
}

export interface CustomerReview {
  id: string;
  sessionId: string;
  consultantId: string;
  consultantName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface CustomerNote {
  id: string;
  content: string;
  createdBy: string;
  createdAt: string;
  isInternal: boolean;
}