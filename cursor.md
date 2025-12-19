# React + Supabase Boilerplate

## Project Overview

This is a production-ready React boilerplate with Supabase integration, designed for building modern web applications with authentication, database, and storage capabilities.

## Tech Stack

### Core
- **React 19.2.0** - UI library
- **TypeScript 5.9.3** - Type safety
- **Vite (rolldown-vite)** - Build tool and dev server

### Backend & Services
- **Supabase** - Authentication, PostgreSQL database, and file storage
  - `@supabase/supabase-js` - Supabase client

### State Management
- **TanStack Query (React Query)** - Server state management for API/data fetching
- **Zustand** - Client state management (auth, UI state)

### Routing
- **React Router v6** - Client-side routing with protected routes

### Forms & Validation
- **React Hook Form** - Form handling and validation
- **Zod** - Schema validation
- **@hookform/resolvers** - Zod resolver for React Hook Form

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library built on Radix UI and Tailwind
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

### UI Utilities
- **class-variance-authority** - Component variant management
- **clsx** - Conditional className utility
- **tailwind-merge** - Merge Tailwind classes intelligently
- **lucide-react** - Icon library

### Utilities
- **date-fns** - Date formatting and manipulation

## Project Structure

```
src/
├── lib/
│   ├── supabase.ts          # Supabase client initialization
│   ├── queryClient.ts       # TanStack Query client setup
│   └── utils.ts             # Utility functions (cn, etc.)
├── stores/
│   └── authStore.ts         # Zustand auth store
├── hooks/
│   ├── useAuth.ts           # Auth hook (Supabase + Zustand)
│   ├── useSupabaseQuery.ts  # TanStack Query hooks for Supabase
│   └── useSupabaseStorage.ts # Storage hooks
├── components/
│   ├── ui/                  # shadcn/ui components (Button, Input, Card, etc.)
│   ├── auth/
│   │   ├── LoginForm.tsx    # Login form example
│   │   └── SignupForm.tsx   # Signup form example
│   ├── layout/              # Reusable layout components
│   │   ├── Layout.tsx       # Main layout wrapper
│   │   ├── Header.tsx       # Navigation header
│   │   └── Footer.tsx       # Footer component
│   ├── error/
│   │   └── ErrorBoundary.tsx # React Error Boundary
│   ├── loading/
│   │   └── LoadingSpinner.tsx # Loading states
│   └── ProtectedRoute.tsx   # Route protection wrapper
├── pages/
│   ├── Home.tsx             # Home page
│   ├── Login.tsx            # Login page
│   ├── Signup.tsx           # Signup page
│   └── Dashboard.tsx        # Protected dashboard example
├── routes/
│   └── index.tsx            # React Router configuration
├── types/
│   └── supabase.ts          # Generated Supabase types
├── constants/
│   └── index.ts             # App-wide constants
├── App.tsx                  # Main app component with router
└── main.tsx                 # Entry point with providers
```

## Development Guidelines

### Code Style
- Use TypeScript for all files
- Follow React best practices (functional components, hooks)
- Use meaningful variable and function names
- Add comprehensive comments explaining complex logic
- Keep components small and focused (single responsibility)

### File Naming
- Components: PascalCase (e.g., `LoginForm.tsx`)
- Hooks: camelCase starting with "use" (e.g., `useAuth.ts`)
- Utilities: camelCase (e.g., `utils.ts`)
- Types: PascalCase (e.g., `supabase.ts`)

### Component Organization
- Keep reusable components in `components/ui/` (shadcn/ui)
- Keep feature-specific components in feature folders (e.g., `components/auth/`)
- Layout components in `components/layout/`
- Shared utilities in `lib/`

### State Management Patterns
- **Server State**: Use TanStack Query for all Supabase data fetching
- **Client State**: Use Zustand for UI state (auth, theme, modals, etc.)
- **Form State**: Use React Hook Form for form state management
- **Local State**: Use `useState` for component-specific state

### Mobile-First Responsive Design

**Approach**: All styles default to mobile (320px+), then enhance for larger screens.

**Tailwind Breakpoints:**
- Base: Mobile (320px+) - default styles
- `sm:` - 640px+ (small tablets)
- `md:` - 768px+ (tablets)
- `lg:` - 1024px+ (desktops)
- `xl:` - 1280px+ (large desktops)
- `2xl:` - 1536px+ (extra large desktops)

**Best Practices:**
- Start with mobile layout (stack vertically)
- Use `md:` or `lg:` to switch to horizontal layouts
- Ensure touch targets are at least 44x44px
- Use responsive text sizes: `text-sm md:text-base lg:text-lg`
- Use responsive spacing: `p-4 md:p-6 lg:p-8`
- Test on actual mobile devices

### Form Handling
- Use React Hook Form for all forms
- Validate with Zod schemas
- Use `@hookform/resolvers` to connect Zod with React Hook Form
- Display validation errors inline
- Show loading states during submission

### Error Handling
- Use React Error Boundaries for render errors
- Handle API errors in TanStack Query error callbacks
- Display user-friendly error messages
- Log errors in development, report in production

### Authentication Flow
1. User signs up/logs in via Supabase Auth
2. Session stored in Zustand store
3. Protected routes check auth state
4. Session persists across page refreshes
5. Auto-refresh session tokens

### Supabase Integration
- Use `useSupabaseQuery` hook for database queries
- Use `useSupabaseStorage` hook for file operations
- Use `useAuth` hook for authentication
- All Supabase operations go through custom hooks
- Type safety with generated Supabase types

### Reusable Components

**Layout Components:**
- `Layout` - Main app layout wrapper
- `Header` - Navigation header with responsive menu
- `Footer` - Footer component

**Form Components:**
- `FormField` - Reusable form field wrapper
- `FormError` - Error message display
- `FormLabel` - Accessible form labels

**UI Components:**
- All shadcn/ui components (Button, Input, Card, etc.)
- `LoadingSpinner` - Loading indicator
- `ErrorBoundary` - Error boundary wrapper

**Navigation:**
- `NavLink` - Active route highlighting
- `MobileMenu` - Responsive mobile navigation

### Environment Variables

Required environment variables (in `.env`):
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Type Generation

Generate Supabase types:
```bash
npx supabase gen types typescript --project-id your-project-id > src/types/supabase.ts
```

### Common Patterns

**Protected Route:**
```tsx
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

**Supabase Query:**
```tsx
const { data, isLoading, error } = useSupabaseQuery('table_name', {
  select: '*',
  filters: { column: 'value' }
});
```

**Form with Validation:**
```tsx
const form = useForm({
  resolver: zodResolver(schema),
  defaultValues: { ... }
});
```

### Path Aliases

Use `@/` prefix for imports from `src/`:
```tsx
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
```

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Notes

- All components are mobile-first responsive
- Code includes comprehensive comments for readability
- Follow TypeScript strict mode
- Use functional components and hooks exclusively
- Keep components composable and reusable

