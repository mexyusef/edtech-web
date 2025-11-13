import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function POST(
  request: NextRequest,
  { params }: { params: { videoId: string } }
) {
  try {
    const { videoId } = params;
    
    // Get the form data from the request
    const formData = await request.formData();
    
    // Forward the request to the FastAPI backend
    const response = await fetch(`${API_BASE_URL}/api/v1/videos/${videoId}/upload-file`, {
      method: 'POST',
      body: formData,
      headers: {
        // Forward any authorization headers
        ...(request.headers.get('authorization') && {
          'Authorization': request.headers.get('authorization')!
        }),
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'File upload failed' }));
      return NextResponse.json(
        { error: errorData.message || 'File upload failed' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('File upload API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
