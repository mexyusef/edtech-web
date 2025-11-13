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
  Calendar,
  Clock,
  Video,
  Settings,
  Play,
  Pause,
  Square,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Link as LinkIcon
} from 'lucide-react';
import Link from 'next/link';

export default function LiveSessionsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const sessions = [
    {
      id: 1,
      title: 'Introduction to React Hooks',
      course: 'Advanced React Concepts',
      date: '2024-03-20',
      time: '14:00',
      duration: 60,
      status: 'scheduled',
      attendees: 25,
      maxAttendees: 50,
      description: 'Deep dive into React Hooks and their practical applications'
    },
    {
      id: 2,
      title: 'Database Design Workshop',
      course: 'Database Fundamentals',
      date: '2024-03-18',
      time: '10:00',
      duration: 90,
      status: 'live',
      attendees: 32,
      maxAttendees: 40,
      description: 'Hands-on workshop for designing efficient database schemas'
    },
    {
      id: 3,
      title: 'Python Q&A Session',
      course: 'Python for Beginners',
      date: '2024-03-15',
      time: '16:00',
      duration: 45,
      status: 'completed',
      attendees: 28,
      maxAttendees: 35,
      description: 'Open Q&A session for Python beginners'
    },
    {
      id: 4,
      title: 'Web Development Best Practices',
      course: 'Introduction to Web Development',
      date: '2024-03-22',
      time: '11:00',
      duration: 75,
      status: 'scheduled',
      attendees: 18,
      maxAttendees: 30,
      description: 'Learn industry best practices for web development'
    }
  ];

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || session.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'live':
        return <Play className="h-4 w-4" />;
      case 'scheduled':
        return <Calendar className="h-4 w-4" />;
      case 'completed':
        return <Square className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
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
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Schedule Session
              </Button>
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
              <Link href="/dashboard/students" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                <Users className="h-5 w-5" />
                <span>Students</span>
              </Link>
              <Link href="/dashboard/live-sessions" className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                <Video className="h-5 w-5" />
                <span>Live Sessions</span>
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
              Live Sessions
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Schedule and manage your live learning sessions
            </p>
          </div>

          {/* Filters and Search */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search sessions..."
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
                <option value="completed">Completed</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>

          {/* Session Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {sessions.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Total Sessions
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-red-600">
                  {sessions.filter(s => s.status === 'live').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Live Now
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">
                  {sessions.filter(s => s.status === 'scheduled').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Scheduled
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-purple-600">
                  {sessions.reduce((sum, session) => sum + session.attendees, 0)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Total Attendees
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sessions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSessions.map((session) => (
              <Card key={session.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={getStatusColor(session.status)}>
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(session.status)}
                            <span className="capitalize">{session.status}</span>
                          </div>
                        </Badge>
                        {session.status === 'live' && (
                          <div className="flex items-center space-x-1 text-red-600">
                            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                            <span className="text-sm font-medium">LIVE</span>
                          </div>
                        )}
                      </div>
                      <CardTitle className="text-lg line-clamp-2">
                        {session.title}
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {session.course}
                      </CardDescription>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                    {session.description}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                          <Calendar className="h-4 w-4" />
                          <span>{session.date}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                          <Clock className="h-4 w-4" />
                          <span>{session.time} ({session.duration}min)</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                        <Users className="h-4 w-4" />
                        <span>{session.attendees}/{session.maxAttendees} attendees</span>
                      </div>
                      <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(session.attendees / session.maxAttendees) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    {session.status === 'live' ? (
                      <Button className="flex-1 bg-red-600 hover:bg-red-700">
                        <Play className="h-4 w-4 mr-2" />
                        Join Live
                      </Button>
                    ) : session.status === 'scheduled' ? (
                      <Button variant="outline" className="flex-1">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    ) : (
                      <Button variant="outline" className="flex-1">
                        <Play className="h-4 w-4 mr-2" />
                        View Recording
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <LinkIcon className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredSessions.length === 0 && (
            <div className="text-center py-12">
              <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No sessions found
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'Get started by scheduling your first live session'
                }
              </p>
              {!searchTerm && filterStatus === 'all' && (
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Your First Session
                </Button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
