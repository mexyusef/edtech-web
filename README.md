# EdTech Platform - Next.js Frontend

Modern frontend for EdTech platform with backend switching capabilities.

## Quick Start

```bash
# Clone
git clone https://github.com/mexyusef/edtech-web.git
cd edtech-web

# Setup
bun install  # or npm install

# Configure
cp .env.example .env.local
# Edit .env.local with your API URLs

# Run
bun run dev  # or npm run dev
```

Open http://localhost:3000

## Tech Stack
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Bun** - JavaScript runtime (recommended)
- **shadcn/ui** - UI components

## Features
- **Responsive Design** - Works on all devices
- **Modern UI** - Clean, intuitive interface
- **Dark Mode** - Theme support
- **Authentication** - JWT-based login system
- **Dashboard** - Analytics and management
- **Course Management** - Create and manage courses
- **Video Player** - Stream educational content

## Environment Variables

```env
# Backend URLs
NEXT_PUBLIC_FASTAPI_URL=http://localhost:8002
NEXT_PUBLIC_DJANGO_URL=http://localhost:8001
NEXT_PUBLIC_SPRINGBOOT_URL=http://localhost:8003

# Default backend (fastapi, django, or springboot)
NEXT_PUBLIC_DEFAULT_BACKEND=fastapi

# Optional: Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Available Scripts

```bash
bun run dev          # Development server
bun run build        # Production build
bun run start        # Start production
bun run lint         # Run ESLint
bun run type-check   # TypeScript check
```

## Pages

### Public
- `/` - Homepage
- `/login` - Login page
- `/signup` - Sign up page
- `/features` - Features showcase
- `/pricing` - Pricing plans

### Dashboard (Protected)
- `/dashboard` - Main dashboard
- `/dashboard/courses` - Course management
- `/dashboard/analytics` - Analytics view
- `/dashboard/settings` - User settings

## Backend Switching

The frontend can connect to any backend:

```tsx
import { useBackendSwitcher } from '@/hooks/use-backend-switcher'

function BackendSelector() {
  const { currentBackend, switchBackend, backends } = useBackendSwitcher()

  return (
    <select onChange={(e) => switchBackend(e.target.value)}>
      {backends.map(backend => (
        <option key={backend.id} value={backend.id}>
          {backend.name}
        </option>
      ))}
    </select>
  )
}
```

## License

MIT License © 2025 Yusef Ulum
