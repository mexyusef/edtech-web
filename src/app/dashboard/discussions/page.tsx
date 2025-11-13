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
  MessageSquare,
  ThumbsUp,
  MessageCircle,
  Pin,
  Clock,
  User,
  Reply,
  MoreVertical,
  Settings
} from 'lucide-react';
import Link from 'next/link';

export default function DiscussionsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const discussions = [
    {
      id: 1,
      title: 'How to handle async operations in React?',
      content: 'I\'m struggling with managing async operations in React components. What are the best practices?',
      author: 'John Doe',
      course: 'Advanced React Concepts',
      category: 'question',
      replies: 8,
      likes: 12,
      isPinned: true,
      isAnswered: true,
      createdAt: '2 hours ago',
      lastActivity: '30 minutes ago'
    },
    {
      id: 2,
      title: 'Database normalization vs denormalization',
      content: 'Can someone explain when to use normalization vs denormalization in database design?',
      author: 'Sarah Smith',
      course: 'Database Fundamentals',
      category: 'discussion',
      replies: 15,
      likes: 23,
      isPinned: false,
      isAnswered: true,
      createdAt: '5 hours ago',
      lastActivity: '1 hour ago'
    },
    {
      id: 3,
      title: 'Python list comprehensions - best practices',
      content: 'What are some advanced techniques for using list comprehensions effectively?',
      author: 'Mike Johnson',
      course: 'Python for Beginners',
      category: 'question',
      replies: 6,
      likes: 9,
      isPinned: false,
      isAnswered: false,
      createdAt: '1 day ago',
      lastActivity: '3 hours ago'
    },
    {
      id: 4,
      title: 'Web accessibility guidelines',
      content: 'Let\'s discuss the most important accessibility guidelines for modern web development.',
      author: 'Emily Davis',
      course: 'Introduction to Web Development',
      category: 'discussion',
      replies: 12,
      likes: 18,
      isPinned: true,
      isAnswered: false,
      createdAt: '2 days ago',
      lastActivity: '4 hours ago'
    },
    {
      id: 5,
      title: 'Course feedback and suggestions',
      content: 'Share your thoughts on how we can improve the course content and structure.',
      author: 'David Wilson',
      course: 'General',
      category: 'feedback',
      replies: 22,
      likes: 31,
      isPinned: false,
      isAnswered: false,
      createdAt: '3 days ago',
      lastActivity: '2 hours ago'
    }
  ];

  const filteredDiscussions = discussions.filter(discussion => {
    const matchesSearch = discussion.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         discussion.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         discussion.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterCategory === 'all' || discussion.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'question':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'discussion':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'feedback':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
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
                New Discussion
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
              <Link href="/dashboard/discussions" className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                <MessageSquare className="h-5 w-5" />
                <span>Discussions</span>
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
              Discussions
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Engage with your students and foster learning through discussions
            </p>
          </div>

          {/* Filters and Search */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search discussions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">All Categories</option>
                <option value="question">Questions</option>
                <option value="discussion">Discussions</option>
                <option value="feedback">Feedback</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>

          {/* Discussion Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {discussions.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Total Discussions
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">
                  {discussions.filter(d => d.category === 'question').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Questions
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">
                  {discussions.filter(d => d.isAnswered).length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Answered
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-purple-600">
                  {discussions.reduce((sum, d) => sum + d.replies, 0)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Total Replies
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Discussions List */}
          <div className="space-y-4">
            {filteredDiscussions.map((discussion) => (
              <Card key={discussion.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2 flex-wrap">
                          {discussion.isPinned && (
                            <Pin className="h-4 w-4 text-orange-500" />
                          )}
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-1">
                            {discussion.title}
                          </h3>
                          <Badge className={getCategoryColor(discussion.category)}>
                            {discussion.category}
                          </Badge>
                          {discussion.isAnswered && (
                            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              Answered
                            </Badge>
                          )}
                        </div>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>

                      <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                        {discussion.content}
                      </p>

                      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center space-x-4">
                          <span>by {discussion.author}</span>
                          <span>in {discussion.course}</span>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{discussion.createdAt}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{discussion.likes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MessageCircle className="h-4 w-4" />
                            <span>{discussion.replies}</span>
                          </div>
                          <span>Last activity: {discussion.lastActivity}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 mt-4">
                        <Button variant="outline" size="sm">
                          <Reply className="h-4 w-4 mr-2" />
                          Reply
                        </Button>
                        <Button variant="ghost" size="sm">
                          <ThumbsUp className="h-4 w-4 mr-2" />
                          Like
                        </Button>
                        {!discussion.isPinned && (
                          <Button variant="ghost" size="sm">
                            <Pin className="h-4 w-4 mr-2" />
                            Pin
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredDiscussions.length === 0 && (
            <div className="text-center py-12">
              <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No discussions found
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {searchTerm || filterCategory !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'Start engaging with your students by creating the first discussion'
                }
              </p>
              {!searchTerm && filterCategory === 'all' && (
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Start First Discussion
                </Button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
