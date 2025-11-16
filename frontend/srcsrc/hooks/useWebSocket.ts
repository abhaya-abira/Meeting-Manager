import { useEffect, useState } from 'react';
import { websocketService } from './websocket';

export const useWebSocket = () => {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    websocketService.connect();

    websocketService.on('connect', () => {
      setIsConnected(true);
    });

    websocketService.on('disconnect', () => {
      setIsConnected(false);
    });

    return () => {
      websocketService.disconnect();
    };
  }, []);

  return {
    isConnected,
    emit: websocketService.emit,
    on: websocketService.on,
  };
};
