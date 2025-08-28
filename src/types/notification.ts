export interface Notification {
  id: string;
  type: 'purchase_interest' | 'new_vehicle' | 'contact';
  title: string;
  message: string;
  carId?: string;
  carName?: string;
  customerInfo?: {
    name: string;
    id: string;
    phone: string;
  };
  timestamp: Date;
  read: boolean;
}

export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
}