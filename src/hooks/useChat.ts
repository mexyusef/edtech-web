import { useState, useEffect, useCallback, useRef } from 'react';

export interface ChatMessage {
  id: string;
  user: string;
  message: string;
  time: string;
  isInstructor: boolean;
  avatar?: string;
}

interface UseChatOptions {
  streamId?: string;
  websocketUrl?: string;
}

interface UseChatReturn {
  messages: ChatMessage[];
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  sendMessage: (message: string, user: string, isInstructor?: boolean) => void;
  connect: () => void;
  disconnect: () => void;
  clearMessages: () => void;
}

export const useChat = (options: UseChatOptions = {}): UseChatReturn => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  // Mock initial messages for demo
  const mockMessages: ChatMessage[] = [
    {
      id: '1',
      user: 'John Doe',
      message: 'Great explanation of React hooks!',
      time: '14:32',
      isInstructor: false,
    },
    {
      id: '2',
      user: 'Sarah Smith',
      message: 'Can you show the useEffect example again?',
      time: '14:33',
      isInstructor: false,
    },
    {
      id: '3',
      user: 'Instructor',
      message: 'Sure! Let me go back to that slide',
      time: '14:33',
      isInstructor: true,
    },
    {
      id: '4',
      user: 'Mike Johnson',
      message: 'This is really helpful, thank you!',
      time: '14:34',
      isInstructor: false,
    },
    {
      id: '5',
      user: 'Emily Davis',
      message: 'What about custom hooks?',
      time: '14:35',
      isInstructor: false,
    },
  ];

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    setIsConnecting(true);
    setError(null);

    try {
      const wsUrl = options.websocketUrl || `ws://localhost:8000/api/v1/ws/chat/${options.streamId || 'demo'}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        setIsConnecting(false);
        setError(null);
        // Load mock messages for demo
        setMessages(mockMessages);
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.type === 'chat') {
            const message: ChatMessage = {
              id: data.id,
              user: data.user,
              message: data.message,
              time: data.time,
              isInstructor: data.isInstructor,
            };
            setMessages(prev => [...prev, message]);
          } else if (data.type === 'system') {
            console.log('System message:', data.message);
          }
        } catch (err) {
          console.error('Error parsing WebSocket message:', err);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        setError('WebSocket connection error');
        setIsConnecting(false);
      };

      ws.onclose = () => {
        setIsConnected(false);
        setIsConnecting(false);
        wsRef.current = null;
      };

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect to chat');
      setIsConnecting(false);
    }
  }, [options.websocketUrl, options.streamId]);

  const disconnect = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setIsConnected(false);
    setIsConnecting(false);
    setError(null);
  }, []);

  const sendMessage = useCallback((message: string, user: string, isInstructor: boolean = false) => {
    if (!message.trim() || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      return;
    }

    const messageData = {
      user,
      message: message.trim(),
      isInstructor,
    };

    try {
      wsRef.current.send(JSON.stringify(messageData));
    } catch (err) {
      console.error('Error sending message:', err);
      setError('Failed to send message');
    }
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  // Auto-connect on mount
  useEffect(() => {
    connect();
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return {
    messages,
    isConnected,
    isConnecting,
    error,
    sendMessage,
    connect,
    disconnect,
    clearMessages,
  };
};
