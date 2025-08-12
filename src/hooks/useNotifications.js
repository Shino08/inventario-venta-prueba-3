import { useState, useCallback } from 'react';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((mensaje, tipo = 'info', duracion = 5000) => {
    const id = Date.now() + Math.random();
    const notification = {
      id,
      mensaje,
      tipo,
      timestamp: Date.now()
    };

    setNotifications(prev => [...prev, notification]);

    // Auto-remover después del tiempo especificado
    setTimeout(() => {
      removeNotification(id);
    }, duracion);

    return id;
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return {
    notifications,
    addNotification,
    removeNotification,
    clearAllNotifications
  };
};


