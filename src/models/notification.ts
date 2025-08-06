export interface Notification {
  id: string;
  type: 'poll' | 'message' | 'recommendation' | 'booking' | 'group';
  title: string;
  message: string;
  read: boolean;
  timestamp: Date;
  groupId?: string;
  pollId?: string;
  userId?: string;
  metadata?: Record<string, any>;
}

export interface NotificationPreferences {
  polls: boolean;
  messages: boolean;
  recommendations: boolean;
  bookings: boolean;
  groupUpdates: boolean;
  pushEnabled: boolean;
  emailEnabled: boolean;
}