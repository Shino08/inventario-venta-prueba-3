import { useEffect } from 'react';

export const NotificationItem = ({ notification, onRemove }) => {
  const getIcon = (tipo) => {
    switch(tipo) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'warning': return '⚠️';
      default: return 'ℹ️';
    }
  };

  const getColorClass = (tipo) => {
    switch(tipo) {
      case 'success': return 'bg-green-600';
      case 'error': return 'bg-red-600';
      case 'warning': return 'bg-yellow-600';
      default: return 'bg-blue-600';
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(notification.id);
    }, 5000);

    return () => clearTimeout(timer);
  }, [notification.id, onRemove]);

  return (
    <div className={`p-4 rounded-lg text-white font-semibold transform transition-all duration-300 max-w-sm ${getColorClass(notification.tipo)} animate-slide-in`}>
      <div className="flex items-center">
        <span className="mr-2">{getIcon(notification.tipo)}</span>
        <span className="text-sm flex-1">{notification.mensaje}</span>
        <button 
          onClick={() => onRemove(notification.id)}
          className="ml-4 text-white hover:text-gray-200 text-lg transition-colors"
        >
          ×
        </button>
      </div>
    </div>
  );
};

const NotificationContainer = ({ notifications, onRemove }) => {
  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};


