'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  BookOpen, 
  ArrowLeft,
  Upload,
  Video,
  FileVideo,
  X,
  Check,
  AlertCircle,
  Play,
  Pause,
  RotateCcw,
  Settings,
  Link as LinkIcon,
  Youtube,
  Globe
} from 'lucide-react';
import Link from 'next/link';

export default function VideoUploadPage() {
  const [uploadMethod, setUploadMethod] = useState('file'); // file, url, youtube
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [videoData, setVideoData] = useState({
    title: '',
    description: '',
    course: '',
    tags: '',
    isPublic: true,
    allowDownload: false,
    autoTranscribe: true,
    generateThumbnail: true
  });

  const [urlData, setUrlData] = useState({
    url: '',
    title: '',
    description: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setVideoData(prev => ({ ...prev, [name]: checked }));
    } else {
      setVideoData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setUrlData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setUploadedFiles(acceptedFiles);
    // Auto-fill title from filename
    if (acceptedFiles.length > 0) {
      const fileName = acceptedFiles[0].name.replace(/\.[^/.]+$/, "");
      setVideoData(prev => ({ ...prev, title: fileName }));
    }
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    onDrop(files);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const startUpload = async () => {
    if (uploadedFiles.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const file = uploadedFiles[0]; // For now, handle single file upload

      // Step 1: Initiate upload and get upload URL
      const formData = new FormData();
      formData.append('title', videoData.title || file.name.replace(/\.[^/.]+$/, ""));
      formData.append('description', videoData.description || '');
      formData.append('course_id', videoData.course || '');
      formData.append('tags', videoData.tags || '');
      formData.append('is_public', videoData.isPublic.toString());
      formData.append('allow_download', videoData.allowDownload.toString());
      formData.append('auto_transcribe', videoData.autoTranscribe.toString());

      const initiateResponse = await fetch('/api/videos/upload', {
        method: 'POST',
        body: formData,
      });

      if (!initiateResponse.ok) {
        throw new Error('Failed to initiate upload');
      }

      const { video_id, upload_url } = await initiateResponse.json();
      setUploadProgress(10);

      // Step 2: Upload the actual file
      const uploadFormData = new FormData();
      uploadFormData.append('file', file);

      const uploadResponse = await fetch(upload_url, {
        method: 'POST',
        body: uploadFormData,
      });

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload file');
      }

      setUploadProgress(100);
      setIsUploading(false);

      // Redirect to video details or show success message
      alert('Video uploaded successfully!');

    } catch (error) {
      console.error('Upload failed:', error);
      setIsUploading(false);
      setUploadProgress(0);
      alert('Upload failed. Please try again.');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/videos" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Videos</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline">
                Save as Draft
              </Button>
              <Button onClick={startUpload} disabled={isUploading || uploadedFiles.length === 0}>
                {isUploading ? 'Uploading...' : 'Upload Video'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Upload Video
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Add new video content to your library
          </p>
        </div>

        {/* Upload Method Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Upload Method</CardTitle>
            <CardDescription>
              Choose how you want to add your video content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => setUploadMethod('file')}
                className={`p-4 border-2 rounded-lg text-center transition-colors ${
                  uploadMethod === 'file' 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <Upload className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <h3 className="font-medium text-gray-900 dark:text-white">Upload File</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Upload video files from your device
                </p>
              </button>

              <button
                onClick={() => setUploadMethod('url')}
                className={`p-4 border-2 rounded-lg text-center transition-colors ${
                  uploadMethod === 'url' 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <LinkIcon className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <h3 className="font-medium text-gray-900 dark:text-white">External URL</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Link to videos hosted elsewhere
                </p>
              </button>

              <button
                onClick={() => setUploadMethod('youtube')}
                className={`p-4 border-2 rounded-lg text-center transition-colors ${
                  uploadMethod === 'youtube' 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <Youtube className="h-8 w-8 mx-auto mb-2 text-red-600" />
                <h3 className="font-medium text-gray-900 dark:text-white">YouTube</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Embed YouTube videos
                </p>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* File Upload */}
        {uploadMethod === 'file' && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Upload Files</CardTitle>
              <CardDescription>
                Drag and drop your video files or click to browse
              </CardDescription>
            </CardHeader>
            <CardContent>
              {uploadedFiles.length === 0 ? (
                <div
                  className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-blue-400 transition-colors"
                  onDrop={(e) => {
                    e.preventDefault();
                    const files = Array.from(e.dataTransfer.files);
                    onDrop(files);
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                  }}
                  onDragEnter={(e) => {
                    e.preventDefault();
                  }}
                >
                  <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <div className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    Drop your video files here
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    or click to browse from your computer
                  </p>
                  <input
                    type="file"
                    multiple
                    accept="video/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload">
                    <Button variant="outline" className="cursor-pointer">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Files
                    </Button>
                  </label>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                    Supported formats: MP4, MOV, AVI, WMV (Max 2GB per file)
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileVideo className="h-8 w-8 text-blue-600" />
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {file.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {formatFileSize(file.size)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {isUploading && (
                          <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${uploadProgress}%` }}
                            ></div>
                          </div>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                          disabled={isUploading}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  
                  {isUploading && (
                    <div className="text-center py-4">
                      <div className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                        Uploading... {Math.round(uploadProgress)}%
                      </div>
                      <p className="text-gray-600 dark:text-gray-300">
                        Please don't close this page while uploading
                      </p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* URL Input */}
        {uploadMethod === 'url' && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Video URL</CardTitle>
              <CardDescription>
                Enter the URL of your video hosted on external platforms
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="videoUrl">Video URL *</Label>
                <Input
                  id="videoUrl"
                  name="url"
                  value={urlData.url}
                  onChange={handleUrlChange}
                  placeholder="https://example.com/video.mp4"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="urlTitle">Title</Label>
                <Input
                  id="urlTitle"
                  name="title"
                  value={urlData.title}
                  onChange={handleUrlChange}
                  placeholder="Video title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="urlDescription">Description</Label>
                <textarea
                  id="urlDescription"
                  name="description"
                  rows={3}
                  value={urlData.description}
                  onChange={handleUrlChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Video description"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* YouTube Embed */}
        {uploadMethod === 'youtube' && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>YouTube Video</CardTitle>
              <CardDescription>
                Enter a YouTube video URL to embed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="youtubeUrl">YouTube URL *</Label>
                <Input
                  id="youtubeUrl"
                  name="url"
                  value={urlData.url}
                  onChange={handleUrlChange}
                  placeholder="https://www.youtube.com/watch?v=..."
                  required
                />
              </div>
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-800 dark:text-blue-200">
                    <p className="font-medium mb-1">YouTube Integration</p>
                    <p>We'll automatically extract the title, description, and thumbnail from the YouTube video.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Video Details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Video Details</CardTitle>
            <CardDescription>
              Add information about your video content
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                name="title"
                value={videoData.title}
                onChange={handleInputChange}
                placeholder="Enter video title"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                name="description"
                rows={4}
                value={videoData.description}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe what students will learn from this video..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="course">Course</Label>
                <select
                  id="course"
                  name="course"
                  value={videoData.course}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select a course</option>
                  <option value="react-advanced">Advanced React Concepts</option>
                  <option value="database-fundamentals">Database Fundamentals</option>
                  <option value="python-beginners">Python for Beginners</option>
                  <option value="web-development">Web Development Fundamentals</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input
                  id="tags"
                  name="tags"
                  value={videoData.tags}
                  onChange={handleInputChange}
                  placeholder="react, hooks, javascript"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Video Settings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Video Settings</CardTitle>
            <CardDescription>
              Configure how your video behaves
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Public video
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Make this video visible to all students
                </p>
              </div>
              <input 
                type="checkbox" 
                name="isPublic"
                checked={videoData.isPublic}
                onChange={handleInputChange}
                className="rounded" 
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Allow downloads
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Let students download this video
                </p>
              </div>
              <input 
                type="checkbox" 
                name="allowDownload"
                checked={videoData.allowDownload}
                onChange={handleInputChange}
                className="rounded" 
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Auto-generate transcription
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Automatically create subtitles and transcripts
                </p>
              </div>
              <input 
                type="checkbox" 
                name="autoTranscribe"
                checked={videoData.autoTranscribe}
                onChange={handleInputChange}
                className="rounded" 
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Generate thumbnail
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Automatically create video thumbnail
                </p>
              </div>
              <input 
                type="checkbox" 
                name="generateThumbnail"
                checked={videoData.generateThumbnail}
                onChange={handleInputChange}
                className="rounded" 
              />
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-6">
          <Link href="/dashboard/videos">
            <Button variant="outline">
              Cancel
            </Button>
          </Link>
          <div className="flex space-x-4">
            <Button variant="outline">
              Save as Draft
            </Button>
            <Button onClick={startUpload} disabled={isUploading}>
              {isUploading ? 'Uploading...' : 'Upload Video'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
