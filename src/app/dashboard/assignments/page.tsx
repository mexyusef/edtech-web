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
  FileText,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  Settings,
  Download,
  Upload,
  GraduationCap,
  Target,
  TrendingUp
} from 'lucide-react';
import Link from 'next/link';

export default function AssignmentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const assignments = [
    {
      id: 1,
      title: 'React Component Architecture',
      description: 'Build a complex React application using advanced component patterns and state management',
      course: 'Advanced React Concepts',
      dueDate: '2024-03-25T23:59:00Z',
      status: 'active',
      submissions: 28,
      totalStudents: 45,
      maxPoints: 100,
      avgScore: 85.5,
      type: 'project',
      difficulty: 'advanced',
      estimatedTime: '4-6 hours',
      createdDate: '2024-03-15',
      allowLateSubmission: true,
      autoGrading: false
    },
    {
      id: 2,
      title: 'Database Schema Design',
      description: 'Design and implement a normalized database schema for an e-commerce platform',
      course: 'Database Fundamentals',
      dueDate: '2024-03-22T23:59:00Z',
      status: 'active',
      submissions: 15,
      totalStudents: 32,
      maxPoints: 75,
      avgScore: 78.2,
      type: 'assignment',
      difficulty: 'intermediate',
      estimatedTime: '2-3 hours',
      createdDate: '2024-03-12',
      allowLateSubmission: false,
      autoGrading: false
    },
    {
      id: 3,
      title: 'Python Functions Quiz',
      description: 'Test your understanding of Python functions, decorators, and functional programming concepts',
      course: 'Python for Beginners',
      dueDate: '2024-03-20T23:59:00Z',
      status: 'completed',
      submissions: 67,
      totalStudents: 67,
      maxPoints: 50,
      avgScore: 42.8,
      type: 'quiz',
      difficulty: 'beginner',
      estimatedTime: '30 minutes',
      createdDate: '2024-03-10',
      allowLateSubmission: false,
      autoGrading: true
    },
    {
      id: 4,
      title: 'CSS Grid Layout Challenge',
      description: 'Create responsive layouts using CSS Grid and modern CSS techniques',
      course: 'Web Development Fundamentals',
      dueDate: '2024-03-28T23:59:00Z',
      status: 'draft',
      submissions: 0,
      totalStudents: 38,
      maxPoints: 60,
      avgScore: 0,
      type: 'assignment',
      difficulty: 'intermediate',
      estimatedTime: '2-4 hours',
      createdDate: '2024-03-18',
      allowLateSubmission: true,
      autoGrading: false
    },
    {
      id: 5,
      title: 'API Development Final Project',
      description: 'Build a complete REST API with authentication, validation, and documentation',
      course: 'Backend Development',
      dueDate: '2024-04-01T23:59:00Z',
      status: 'active',
      submissions: 8,
      totalStudents: 25,
      maxPoints: 150,
      avgScore: 92.3,
      type: 'project',
      difficulty: 'advanced',
      estimatedTime: '8-10 hours',
      createdDate: '2024-03-20',
      allowLateSubmission: true,
      autoGrading: false
    }
  ];

  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || assignment.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'project':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'assignment':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'quiz':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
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

  const getSubmissionRate = (submissions: number, total: number) => {
    return total > 0 ? Math.round((submissions / total) * 100) : 0;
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
              <Link href="/dashboard/assignments/new">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  New Assignment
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
              <Link href="/dashboard/assignments" className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                <FileText className="h-5 w-5" />
                <span>Assignments</span>
              </Link>
              <Link href="/dashboard/quizzes" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                <Target className="h-5 w-5" />
                <span>Quizzes</span>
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
              Assignments
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Create and manage assignments, projects, and assessments
            </p>
          </div>

          {/* Filters and Search */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search assignments..."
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
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="draft">Draft</option>
                <option value="overdue">Overdue</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>

          {/* Assignment Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {assignments.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Total Assignments
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">
                  {assignments.filter(a => a.status === 'active').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Active
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">
                  {assignments.reduce((sum, a) => sum + a.submissions, 0)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Total Submissions
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-purple-600">
                  {Math.round(assignments.reduce((sum, a) => sum + a.avgScore, 0) / assignments.length) || 0}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Avg. Score
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Assignments Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredAssignments.map((assignment) => (
              <Card key={assignment.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={getStatusColor(assignment.status)}>
                          {assignment.status}
                        </Badge>
                        <Badge className={getTypeColor(assignment.type)}>
                          {assignment.type}
                        </Badge>
                        <Badge className={getDifficultyColor(assignment.difficulty)}>
                          {assignment.difficulty}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg line-clamp-2">
                        {assignment.title}
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {assignment.course}
                      </CardDescription>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                    {assignment.description}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                          <Calendar className="h-4 w-4" />
                          <span>Due: {formatDate(assignment.dueDate)}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                          <Clock className="h-4 w-4" />
                          <span>{assignment.estimatedTime}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                        <Users className="h-4 w-4" />
                        <span>{assignment.submissions}/{assignment.totalStudents} submitted</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                        <GraduationCap className="h-4 w-4" />
                        <span>{assignment.maxPoints} points</span>
                      </div>
                    </div>

                    {/* Submission Progress */}
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600 dark:text-gray-300">Submission Rate</span>
                        <span className="text-gray-900 dark:text-white">
                          {getSubmissionRate(assignment.submissions, assignment.totalStudents)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${getSubmissionRate(assignment.submissions, assignment.totalStudents)}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Average Score */}
                    {assignment.avgScore > 0 && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-300">Average Score</span>
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="text-gray-900 dark:text-white font-medium">
                            {assignment.avgScore.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Features */}
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        {assignment.allowLateSubmission ? (
                          <CheckCircle className="h-3 w-3 text-green-600" />
                        ) : (
                          <XCircle className="h-3 w-3 text-red-600" />
                        )}
                        <span>Late Submission</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {assignment.autoGrading ? (
                          <CheckCircle className="h-3 w-3 text-green-600" />
                        ) : (
                          <XCircle className="h-3 w-3 text-red-600" />
                        )}
                        <span>Auto Grading</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <Link href={`/dashboard/assignments/${assignment.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                    </Link>
                    <Link href={`/dashboard/assignments/${assignment.id}/edit`}>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredAssignments.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No assignments found
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'Get started by creating your first assignment'
                }
              </p>
              {!searchTerm && filterStatus === 'all' && (
                <Link href="/dashboard/assignments/new">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Your First Assignment
                  </Button>
                </Link>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
