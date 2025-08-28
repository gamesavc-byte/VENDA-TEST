import { useState, useEffect } from 'react';
import { Notification, NotificationState } from '../types/notification';

const STORAGE_KEY = 'automax_notifications';

export const useNotifications = () => {
  const [notificationState, setNotificationState] = useState<NotificationState>({
    notifications: [],
    unreadCount: 0
  });

  useEffect(() => {
    const savedNotifications = localStorage.getItem(STORAGE_KEY);
    if (savedNotifications) {
      try {
        const notifications = JSON.parse(savedNotifications);
        const unreadCount = notifications.filter((n: Notification) => !n.read).length;
        setNotificationState({ notifications, unreadCount });
      } catch (error) {
        console.error('Error loading notifications:', error);
      }
    }
  }, []);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false
    };

    const updatedNotifications = [newNotification, ...notificationState.notifications];
    const newState = {
      notifications: updatedNotifications,
      unreadCount: notificationState.unreadCount + 1
    };

    setNotificationState(newState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotifications));
  };

  const markAsRead = (notificationId: string) => {
    const updatedNotifications = notificationState.notifications.map(notification =>
      notification.id === notificationId ? { ...notification, read: true } : notification
    );

    const unreadCount = updatedNotifications.filter(n => !n.read).length;
    const newState = { notifications: updatedNotifications, unreadCount };

    setNotificationState(newState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotifications));
  };

  const markAllAsRead = () => {
    const updatedNotifications = notificationState.notifications.map(notification => ({
      ...notification,
      read: true
    }));

    const newState = { notifications: updatedNotifications, unreadCount: 0 };
    setNotificationState(newState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotifications));
  };

  const clearNotifications = () => {
    const newState = { notifications: [], unreadCount: 0 };
    setNotificationState(newState);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    ...notificationState,
    addNotification,
    markAsRead,
    markAllAsRead,
    clearNotifications
  };
};