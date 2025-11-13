'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  BookOpen, 
  Users, 
  Plus,
  Search,
  Filter,
  Video,
  Play,
  Square,
  Pause,
  Settings,
  Calendar,
  Clock,
  Eye,
  MessageSquare,
  Share2,
  MoreVertical,
  Radio,
  Wifi,
  WifiOff,
  Camera,
  Mic,
  MicOff,
  Monitor,
  Smartphone,
  Globe
} from 'lucide-react';
import Link from 'next/link';

export default function LiveStreamingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const streams = [
    {
      id: 1,
      title: 'Advanced React Patterns - Live Coding Session',
      description: 'Building complex React applications with advanced patterns and best practices',
      course: 'Advanced React Concepts',
      status: 'live',
      viewers: 45,
      maxViewers: 100,
      startTime: '2024-03-20T14:00:00Z',
      duration: '02:15:30',
      streamKey: 'live_abc123def456',
      chatEnabled: true,
      recordingEnabled: true,
      thumbnail: '/api/placeholder/320/180'
    },
    {
      id: 2,
      title: 'Database Design Workshop',
      description: 'Interactive workshop on designing efficient database schemas',
      course: 'Database Fundamentals',
      status: 'scheduled',
      viewers: 0,
      maxViewers: 50,
      startTime: '2024-03-22T10:00:00Z',
      duration: '01:30:00',
      streamKey: 'live_def456ghi789',
      chatEnabled: true,
      recordingEnabled: true,
      thumbnail: '/api/placeholder/320/180'
    },
    {
      id: 3,
      title: 'Python Q&A Session',
      description: 'Open Q&A session for Python beginners - bring your questions!',
      course: 'Python for Beginners',
      status: 'ended',
      viewers: 0,
      maxViewers: 75,
      startTime: '2024-03-18T16:00:00Z',
      duration: '01:45:20',
      streamKey: 'live_ghi789jkl012',
      chatEnabled: true,
      recordingEnabled: true,
      thumbnail: '/api/placeholder/320/180'
    },
    {
      id: 4,
      title: 'Web Development Best Practices',
      description: 'Learn industry best practices for modern web development',
      course: 'Web Development Fundamentals',
      status: 'scheduled',
      viewers: 0,
      maxViewers: 60,
      startTime: '2024-03-25T11:00:00Z',
      duration: '02:00:00',
      streamKey: 'live_jkl012mno345',
      chatEnabled: true,
      recordingEnabled: false,
      thumbnail: '/api/placeholder/320/180'
    }
  ];

  const filteredStreams = streams.filter(stream => {
    const matchesSearch = stream.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         stream.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         stream.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || stream.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'ended':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'live':
        return <Radio className="h-4 w-4" />;
      case 'scheduled':
        return <Calendar className="h-4 w-4" />;
      case 'ended':
        return <Square className="h-4 w-4" />;
      default:
        return <Video className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="flex items-center space-x-2">
                <BookOpen className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  EdTech Platform
                </span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/live-streaming/studio">
                <Button variant="outline">
                  <Camera className="h-4 w-4 mr-2" />
                  Go Live
                </Button>
              </Link>
              <Link href="/dashboard/live-streaming/new">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Stream
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen">
          <nav className="p-6">
            <div className="space-y-2">
              <Link href="/dashboard" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                <BookOpen className="h-5 w-5" />
                <span>Overview</span>
              </Link>
              <Link href="/dashboard/courses" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                <BookOpen className="h-5 w-5" />
                <span>Courses</span>
              </Link>
              <Link href="/dashboard/videos" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                <Video className="h-5 w-5" />
                <span>Videos</span>
              </Link>
              <Link href="/dashboard/live-streaming" className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                <Radio className="h-5 w-5" />
                <span>Live Streaming</span>
              </Link>
              <Link href="/dashboard/students" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                <Users className="h-5 w-5" />
                <span>Students</span>
              </Link>
              <Link href="/dashboard/settings" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </Link>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Live Streaming
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Broadcast live lessons and interact with students in real-time
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Link href="/dashboard/live-streaming/studio">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Radio className="h-6 w-6 text-red-600 dark:text-red-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Go Live Now
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Start streaming immediately
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/live-streaming/new">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Schedule Stream
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Plan future live sessions
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Settings className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Stream Settings
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Configure streaming options
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search streams..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="live">Live</option>
                <option value="scheduled">Scheduled</option>
                <option value="ended">Ended</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>

          {/* Stream Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {streams.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Total Streams
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-red-600">
                  {streams.filter(s => s.status === 'live').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Live Now
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">
                  {streams.filter(s => s.status === 'scheduled').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Scheduled
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-purple-600">
                  {streams.reduce((sum, stream) => sum + stream.viewers, 0)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Total Viewers
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Streams Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredStreams.map((stream) => (
              <Card key={stream.id} className="hover:shadow-lg transition-shadow">
                <div className="relative aspect-video bg-gray-200 dark:bg-gray-700 rounded-t-lg overflow-hidden">
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    {stream.status === 'live' ? (
                      <div className="flex items-center space-x-2 text-white">
                        <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
                        <span className="font-medium">LIVE</span>
                      </div>
                    ) : (
                      <Play className="h-12 w-12 text-white" />
                    )}
                  </div>
                  <div className="absolute top-2 right-2">
                    <Badge className={getStatusColor(stream.status)}>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(stream.status)}
                        <span className="capitalize">{stream.status}</span>
                      </div>
                    </Badge>
                  </div>
                  {stream.status === 'live' && (
                    <div className="absolute bottom-2 left-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                      {stream.viewers} viewers
                    </div>
                  )}
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    {stream.duration}
                  </div>
                </div>
                
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg line-clamp-2">
                        {stream.title}
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {stream.course}
                      </CardDescription>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                    {stream.description}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(stream.startTime)}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                          <Users className="h-4 w-4" />
                          <span>{stream.viewers}/{stream.maxViewers}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        {stream.chatEnabled ? (
                          <MessageSquare className="h-4 w-4 text-green-600" />
                        ) : (
                          <MessageSquare className="h-4 w-4 text-gray-400" />
                        )}
                        <span>Chat</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {stream.recordingEnabled ? (
                          <Video className="h-4 w-4 text-green-600" />
                        ) : (
                          <Video className="h-4 w-4 text-gray-400" />
                        )}
                        <span>Recording</span>
                      </div>
                    </div>

                    {stream.status === 'live' && (
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-red-600 h-2 rounded-full" 
                          style={{ width: `${(stream.viewers / stream.maxViewers) * 100}%` }}
                        ></div>
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2 mt-4">
                    {stream.status === 'live' ? (
                      <>
                        <Link href={`/dashboard/live-streaming/studio/${stream.id}`} className="flex-1">
                          <Button className="w-full bg-red-600 hover:bg-red-700">
                            <Radio className="h-4 w-4 mr-2" />
                            Manage Live
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </>
                    ) : stream.status === 'scheduled' ? (
                      <>
                        <Button variant="outline" className="flex-1">
                          <Settings className="h-4 w-4 mr-2" />
                          Edit Stream
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button variant="outline" className="flex-1">
                          <Play className="h-4 w-4 mr-2" />
                          View Recording
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredStreams.length === 0 && (
            <div className="text-center py-12">
              <Radio className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No streams found
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'Get started by creating your first live stream'
                }
              </p>
              {!searchTerm && filterStatus === 'all' && (
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/dashboard/live-streaming/studio">
                    <Button>
                      <Radio className="h-4 w-4 mr-2" />
                      Go Live Now
                    </Button>
                  </Link>
                  <Link href="/dashboard/live-streaming/new">
                    <Button variant="outline">
                      <Plus className="h-4 w-4 mr-2" />
                      Schedule Stream
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
