import React from 'react';
import { Bell, X, Check, CheckCheck, Trash2, Car, MessageCircle, ShoppingCart } from 'lucide-react';
import { Notification } from '../types/notification';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  unreadCount: number;
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({
  isOpen,
  onClose,
  notifications,
  unreadCount,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearAll
}) => {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'purchase_interest':
        return <ShoppingCart className="h-5 w-5 text-red-600" />;
      case 'new_vehicle':
        return <Car className="h-5 w-5 text-red-600" />;
      case 'contact':
        return <MessageCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Bell className="h-5 w-5 text-gray-600" />;
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Agora';
    if (minutes < 60) return `${minutes}m atrás`;
    if (hours < 24) return `${hours}h atrás`;
    return `${days}d atrás`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-end z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-hidden mt-16">
        <div className="flex items-center justify-between p-6 border-b bg-gray-50">
          <div className="flex items-center space-x-2">
            <Bell className="h-6 w-6 text-gray-700" />
            <h2 className="text-xl font-bold text-gray-800">Notificações</h2>
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {notifications.length > 0 && (
          <div className="flex items-center justify-between p-4 border-b bg-gray-50">
            <button
              onClick={onMarkAllAsRead}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700 text-sm"
              disabled={unreadCount === 0}
            >
              <CheckCheck className="h-4 w-4" />
              <span>Marcar todas como lidas</span>
            </button>
            <button
              onClick={onClearAll}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700 text-sm"
            >
              <Trash2 className="h-4 w-4" />
              <span>Limpar todas</span>
            </button>
          </div>
        )}

        <div className="overflow-y-auto max-h-96">
          {notifications.length === 0 ? (
            <div className="p-8 text-center">
              <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Nenhuma notificação</p>
            </div>
          ) : (
            <div className="divide-y">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-gray-50 transition-colors ${
                    !notification.read ? 'bg-red-50 border-l-4 border-red-500' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${
                            !notification.read ? 'text-gray-900' : 'text-gray-700'
                          }`}>
                            {notification.title}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {notification.message}
                          </p>
                          {notification.customerInfo && (
                            <div className="mt-2 p-2 bg-gray-100 rounded text-xs">
                              <p><strong>Cliente:</strong> {notification.customerInfo.name}</p>
                              <p><strong>RG/CPF:</strong> {notification.customerInfo.id}</p>
                              <p><strong>Telefone:</strong> {notification.customerInfo.phone}</p>
                            </div>
                          )}
                          <p className="text-xs text-gray-500 mt-2">
                            {formatTime(notification.timestamp)}
                          </p>
                        </div>
                        {!notification.read && (
                          <button
                            onClick={() => onMarkAsRead(notification.id)}
                            className="text-red-600 hover:text-red-700 ml-2"
                            title="Marcar como lida"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;