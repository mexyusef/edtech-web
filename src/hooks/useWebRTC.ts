import { useState, useEffect, useRef, useCallback } from 'react';

interface UseWebRTCOptions {
  streamUrl?: string;
  iceServers?: RTCIceServer[];
}

interface UseWebRTCReturn {
  peerConnection: RTCPeerConnection | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  startStreaming: (stream: MediaStream) => Promise<void>;
  stopStreaming: () => void;
  addStream: (stream: MediaStream) => void;
  removeStream: () => void;
}

export const useWebRTC = (options: UseWebRTCOptions = {}): UseWebRTCReturn => {
  const [peerConnection, setPeerConnection] = useState<RTCPeerConnection | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);

  const defaultIceServers: RTCIceServer[] = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ];

  const createPeerConnection = useCallback(() => {
    const pc = new RTCPeerConnection({
      iceServers: options.iceServers || defaultIceServers,
    });

    pc.oniceconnectionstatechange = () => {
      console.log('ICE connection state:', pc.iceConnectionState);
      
      switch (pc.iceConnectionState) {
        case 'connected':
        case 'completed':
          setIsConnected(true);
          setIsConnecting(false);
          setError(null);
          break;
        case 'disconnected':
        case 'failed':
          setIsConnected(false);
          setIsConnecting(false);
          setError('Connection failed');
          break;
        case 'connecting':
        case 'checking':
          setIsConnecting(true);
          break;
        case 'closed':
          setIsConnected(false);
          setIsConnecting(false);
          break;
      }
    };

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        console.log('ICE candidate:', event.candidate);
        // In a real implementation, send this candidate to the signaling server
      }
    };

    pc.onnegotiationneeded = async () => {
      try {
        console.log('Negotiation needed');
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        // In a real implementation, send this offer to the signaling server
      } catch (err) {
        console.error('Error during negotiation:', err);
        setError('Negotiation failed');
      }
    };

    pcRef.current = pc;
    setPeerConnection(pc);
    return pc;
  }, [options.iceServers]);

  const startStreaming = useCallback(async (stream: MediaStream) => {
    try {
      setIsConnecting(true);
      setError(null);

      let pc = pcRef.current;
      if (!pc) {
        pc = createPeerConnection();
      }

      // Add stream tracks to peer connection
      stream.getTracks().forEach(track => {
        pc!.addTrack(track, stream);
      });

      // In a real implementation, you would:
      // 1. Connect to a signaling server (WebSocket)
      // 2. Exchange offers/answers with the streaming server
      // 3. Handle ICE candidates
      
      // For demo purposes, we'll simulate a successful connection
      setTimeout(() => {
        setIsConnected(true);
        setIsConnecting(false);
      }, 2000);

    } catch (err) {
      console.error('Error starting stream:', err);
      setError(err instanceof Error ? err.message : 'Failed to start streaming');
      setIsConnecting(false);
    }
  }, [createPeerConnection]);

  const stopStreaming = useCallback(() => {
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
      setPeerConnection(null);
    }
    setIsConnected(false);
    setIsConnecting(false);
    setError(null);
  }, []);

  const addStream = useCallback((stream: MediaStream) => {
    if (pcRef.current) {
      stream.getTracks().forEach(track => {
        pcRef.current!.addTrack(track, stream);
      });
    }
  }, []);

  const removeStream = useCallback(() => {
    if (pcRef.current) {
      const senders = pcRef.current.getSenders();
      senders.forEach(sender => {
        if (sender.track) {
          pcRef.current!.removeTrack(sender);
        }
      });
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopStreaming();
    };
  }, [stopStreaming]);

  return {
    peerConnection,
    isConnected,
    isConnecting,
    error,
    startStreaming,
    stopStreaming,
    addStream,
    removeStream,
  };
};
