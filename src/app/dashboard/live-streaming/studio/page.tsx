'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useCamera } from '@/hooks/useCamera';
import { useWebRTC } from '@/hooks/useWebRTC';
import { useChat } from '@/hooks/useChat';
import { 
  ArrowLeft,
  Radio,
  Square,
  Pause,
  Play,
  Camera,
  CameraOff,
  Mic,
  MicOff,
  Monitor,
  Settings,
  Users,
  MessageSquare,
  Share2,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Wifi,
  WifiOff,
  Eye,
  Heart,
  Send,
  MoreVertical,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import Link from 'next/link';

export default function LiveStudioPage() {
  const [isLive, setIsLive] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [screenShare, setScreenShare] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [streamTitle, setStreamTitle] = useState('Advanced React Patterns - Live Coding');
  const [viewers, setViewers] = useState(0);
  const [duration, setDuration] = useState('00:00:00');

  // Use custom hooks
  const camera = useCamera({ video: true, audio: true });
  const webrtc = useWebRTC();
  const chat = useChat({ streamId: 'demo-stream' });

  // Simulate viewer count and duration updates
  useEffect(() => {
    if (isLive) {
      const viewerInterval = setInterval(() => {
        setViewers(prev => Math.max(0, prev + Math.floor(Math.random() * 5) - 2));
      }, 3000);

      const durationInterval = setInterval(() => {
        setDuration(prev => {
          const [hours, minutes, seconds] = prev.split(':').map(Number);
          const totalSeconds = hours * 3600 + minutes * 60 + seconds + 1;
          const h = Math.floor(totalSeconds / 3600);
          const m = Math.floor((totalSeconds % 3600) / 60);
          const s = totalSeconds % 60;
          return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        });
      }, 1000);

      return () => {
        clearInterval(viewerInterval);
        clearInterval(durationInterval);
      };
    }
  }, [isLive]);

  const startStream = async () => {
    try {
      // Start camera if not already started
      if (!camera.isEnabled) {
        await camera.startCamera();
      }

      // Start WebRTC streaming
      if (camera.stream) {
        await webrtc.startStreaming(camera.stream);
      }

      setIsLive(true);
      setViewers(Math.floor(Math.random() * 20) + 5);
    } catch (error) {
      console.error('Failed to start stream:', error);
      alert('Failed to start stream. Please check your camera permissions.');
    }
  };

  const stopStream = () => {
    webrtc.stopStreaming();
    setIsLive(false);
    setIsRecording(false);
    setViewers(0);
    setDuration('00:00:00');
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const sendMessage = () => {
    if (chatMessage.trim()) {
      chat.sendMessage(chatMessage, 'You', true);
      setChatMessage('');
    }
  };

  const getConnectionStatus = () => {
    if (webrtc.isConnecting || camera.isLoading) return 'connecting';
    if (webrtc.isConnected && camera.isEnabled) return 'connected';
    if (webrtc.error || camera.error) return 'disconnected';
    return 'disconnected';
  };

  const getConnectionStatusColor = () => {
    const status = getConnectionStatus();
    switch (status) {
      case 'connected':
        return 'text-green-600';
      case 'connecting':
        return 'text-yellow-600';
      case 'disconnected':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getConnectionStatusIcon = () => {
    const status = getConnectionStatus();
    switch (status) {
      case 'connected':
        return <Wifi className="h-4 w-4" />;
      case 'connecting':
        return <Clock className="h-4 w-4" />;
      case 'disconnected':
        return <WifiOff className="h-4 w-4" />;
      default:
        return <Wifi className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/live-streaming" className="flex items-center space-x-2 text-gray-300 hover:text-white">
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Streams</span>
              </Link>
              <div className="h-6 w-px bg-gray-600"></div>
              <Input
                value={streamTitle}
                onChange={(e) => setStreamTitle(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white max-w-md"
                placeholder="Stream title"
              />
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Connection Status */}
              <div className={`flex items-center space-x-2 ${getConnectionStatusColor()}`}>
                {getConnectionStatusIcon()}
                <span className="text-sm capitalize">{getConnectionStatus()}</span>
              </div>

              {/* Stream Stats */}
              {isLive && (
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Eye className="h-4 w-4" />
                    <span>{viewers}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{duration}</span>
                  </div>
                </div>
              )}

              {/* Stream Controls */}
              <div className="flex items-center space-x-2">
                {!isLive ? (
                  <Button onClick={startStream} className="bg-red-600 hover:bg-red-700">
                    <Radio className="h-4 w-4 mr-2" />
                    Go Live
                  </Button>
                ) : (
                  <Button onClick={stopStream} variant="outline" className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white">
                    <Square className="h-4 w-4 mr-2" />
                    End Stream
                  </Button>
                )}
                
                <Button
                  onClick={toggleRecording}
                  variant={isRecording ? "default" : "outline"}
                  className={isRecording ? "bg-red-600 hover:bg-red-700" : ""}
                >
                  <div className={`w-3 h-3 rounded-full mr-2 ${isRecording ? 'bg-white animate-pulse' : 'bg-red-600'}`}></div>
                  {isRecording ? 'Recording' : 'Record'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Video Area */}
        <div className="flex-1 flex flex-col">
          {/* Video Preview */}
          <div className="flex-1 bg-black relative">
            {camera.isEnabled && camera.stream ? (
              <video
                ref={camera.videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                {camera.isLoading ? (
                  <div className="text-center">
                    <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4 animate-pulse" />
                    <p className="text-gray-400">Starting Camera...</p>
                  </div>
                ) : camera.error ? (
                  <div className="text-center">
                    <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
                    <p className="text-red-400">Camera Error</p>
                    <p className="text-sm text-gray-500">{camera.error}</p>
                    <Button
                      onClick={camera.startCamera}
                      className="mt-4"
                      variant="outline"
                    >
                      Retry Camera
                    </Button>
                  </div>
                ) : (
                  <div className="text-center">
                    <CameraOff className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-400">Camera Disabled</p>
                    <Button
                      onClick={camera.startCamera}
                      className="mt-4"
                      variant="outline"
                    >
                      Enable Camera
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Live Indicator */}
            {isLive && (
              <div className="absolute top-4 left-4">
                <Badge className="bg-red-600 text-white">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span>LIVE</span>
                  </div>
                </Badge>
              </div>
            )}

            {/* Stream Info Overlay */}
            {isLive && (
              <div className="absolute top-4 right-4 bg-black bg-opacity-75 rounded-lg p-3">
                <div className="text-sm space-y-1">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>{viewers} viewers</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{duration}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Screen Share Overlay */}
            {screenShare && (
              <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-3 py-1 rounded text-sm">
                Screen Sharing
              </div>
            )}
          </div>

          {/* Control Bar */}
          <div className="bg-gray-800 p-4">
            <div className="flex items-center justify-center space-x-4">
              <Button
                variant={camera.isEnabled ? "default" : "outline"}
                size="sm"
                onClick={camera.toggleCamera}
                className={!camera.isEnabled ? "border-red-600 text-red-600" : ""}
                disabled={camera.isLoading}
              >
                {camera.isLoading ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : camera.isEnabled ? (
                  <Camera className="h-4 w-4" />
                ) : (
                  <CameraOff className="h-4 w-4" />
                )}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  // Toggle audio track if available
                  if (camera.stream) {
                    const audioTracks = camera.stream.getAudioTracks();
                    audioTracks.forEach(track => {
                      track.enabled = !track.enabled;
                    });
                  }
                }}
                className="border-gray-600"
              >
                <Mic className="h-4 w-4" />
              </Button>

              <Button
                variant={screenShare ? "default" : "outline"}
                size="sm"
                onClick={() => setScreenShare(!screenShare)}
              >
                <Monitor className="h-4 w-4" />
              </Button>

              <div className="h-6 w-px bg-gray-600"></div>

              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4" />
              </Button>

              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Chat Sidebar */}
        <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Live Chat</h3>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <MessageSquare className="h-4 w-4" />
                <span>{chat.messages.length}</span>
                {chat.isConnected ? (
                  <CheckCircle className="h-4 w-4 text-green-400" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-400" />
                )}
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chat.messages.map((msg) => (
              <div key={msg.id} className="text-sm">
                <div className="flex items-center space-x-2 mb-1">
                  <span className={`font-medium ${msg.isInstructor ? 'text-blue-400' : 'text-gray-300'}`}>
                    {msg.user}
                  </span>
                  {msg.isInstructor && (
                    <Badge variant="secondary" className="text-xs">
                      Instructor
                    </Badge>
                  )}
                  <span className="text-xs text-gray-500">{msg.time}</span>
                </div>
                <p className="text-gray-200">{msg.message}</p>
              </div>
            ))}

            {!chat.isConnected && (
              <div className="text-center text-gray-400 text-sm">
                <AlertCircle className="h-8 w-8 mx-auto mb-2" />
                <p>Chat not working</p>
                <p className="text-xs">Connection failed</p>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex space-x-2">
              <Input
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Type a message..."
                className="bg-gray-700 border-gray-600 text-white"
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              />
              <Button
                onClick={sendMessage}
                size="sm"
                disabled={!chat.isConnected || !chatMessage.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stream Settings Modal (would be implemented as a modal) */}
      {/* Recording Status */}
      {isRecording && (
        <div className="fixed bottom-4 left-4 bg-red-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
          <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">Recording</span>
        </div>
      )}

      {/* Connection Status Alert */}
      {getConnectionStatus() === 'disconnected' && (
        <div className="fixed bottom-4 right-4 bg-red-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm">Connection lost - Attempting to reconnect...</span>
        </div>
      )}

      {connectionStatus === 'connecting' && (
        <div className="fixed bottom-4 right-4 bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
          <Clock className="h-4 w-4 animate-spin" />
          <span className="text-sm">Connecting...</span>
        </div>
      )}
    </div>
  );
}
