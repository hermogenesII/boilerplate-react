# React + Supabase Boilerplate

A production-ready React boilerplate with Supabase integration, built with TypeScript, Tailwind CSS, and modern React patterns. Perfect for building scalable web applications with authentication, database, and storage capabilities.

## ✨ Features

- 🔐 **Authentication** - Email/password and OAuth (Google, GitHub, Apple, Facebook, Twitter, Discord, and more)
- 🗄️ **Database** - PostgreSQL via Supabase with TanStack Query for server state
- 📦 **Storage** - File uploads and management with Supabase Storage
- 🎨 **UI Components** - shadcn/ui component library with Tailwind CSS
- 📱 **Mobile-First** - Responsive design with mobile-first approach
- ⚡ **React 19** - Latest React features (useActionState, useOptimistic, useFormStatus)
- 🔄 **State Management** - TanStack Query (server) + Zustand (client)
- 📝 **Form Handling** - React Hook Form + Zod validation
- 🛡️ **Type Safety** - Full TypeScript support
- 🚀 **Fast Development** - Vite with HMR and optimized builds

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Supabase account (free tier works) - [Sign up here](https://supabase.com)

### Installation

1. **Clone or use this boilerplate:**
   ```bash
   git clone <your-repo-url>
   cd react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```

4. **Configure Supabase:**
   - Create a new project at [supabase.com](https://supabase.com)
   - Get your project URL and anon key from Settings > API
   - Add them to your `.env` file:
     ```env
     VITE_SUPABASE_URL=your-project-url
     VITE_SUPABASE_ANON_KEY=your-anon-key
     ```

5. **Start development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser:**
   - Navigate to `http://localhost:5173`

### Fallback Mode (Development Without Supabase)

If you don't configure Supabase credentials, the app will run in fallback mode with test credentials:
- **Email:** `test@test.com`
- **Password:** `asdfgh`

This allows you to develop and test the UI without setting up Supabase immediately.

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/              # Authentication components
│   │   ├── LoginForm.tsx
│   │   ├── SignupForm.tsx
│   │   └── OAuthButton.tsx
│   ├── layout/            # Reusable layout components
│   │   ├── Container.tsx
│   │   ├── ResponsiveGrid.tsx
│   │   ├── ResponsiveText.tsx
│   │   └── ResponsiveFlex.tsx
│   ├── ui/                # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   └── form.tsx
│   └── ProtectedRoute.tsx # Route protection component
├── hooks/                 # Custom React hooks
│   ├── useAuth.ts         # Authentication hook
│   ├── useSupabaseQuery.ts # Database queries
│   └── useSupabaseStorage.ts # File storage
├── lib/                   # Utilities and configurations
│   ├── supabase.ts        # Supabase client
│   ├── queryClient.ts     # TanStack Query config
│   └── utils.ts           # Helper functions
├── pages/                 # Page components
│   ├── Landing.tsx        # Public landing page
│   ├── Login.tsx          # Login page
│   ├── Signup.tsx         # Signup page
│   └── Dashboard.tsx      # Protected dashboard
├── routes/                # React Router configuration
│   └── index.tsx
├── stores/                # Zustand stores
│   └── authStore.ts       # Authentication state
└── types/                 # TypeScript types
    └── supabase.ts        # Generated Supabase types
```

## 🛠️ Tech Stack

### Core
- **React 19.2.0** - UI library with latest features
- **TypeScript 5.9.3** - Type safety
- **Vite (rolldown-vite)** - Build tool and dev server

### Backend & Services
- **Supabase** - Authentication, PostgreSQL database, and file storage

### State Management
- **TanStack Query (React Query)** - Server state management
- **Zustand** - Client state management

### Routing
- **React Router v6** - Client-side routing with protected routes

### Forms & Validation
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library (Radix UI + Tailwind)
- **Lucide React** - Icon library

## 📚 Usage Examples

### Authentication

#### Sign In with Email/Password
```tsx
import { useAuth } from "@/hooks/useAuth"

function LoginComponent() {
  const { signIn, loading, user } = useAuth()

  const handleLogin = async () => {
    try {
      await signIn("user@example.com", "password")
      // User is now authenticated
    } catch (error) {
      console.error("Login failed:", error)
    }
  }

  if (user) return <div>Welcome, {user.email}!</div>
  return <button onClick={handleLogin}>Sign In</button>
}
```

#### Sign In with OAuth
```tsx
import { useAuth } from "@/hooks/useAuth"

function OAuthLogin() {
  const { signInWithOAuth } = useAuth()

  const handleGoogleLogin = async () => {
    await signInWithOAuth("google")
    // User will be redirected to Google, then back to your app
  }

  return <button onClick={handleGoogleLogin}>Sign in with Google</button>
}
```

#### Protected Routes
```tsx
import { ProtectedRoute } from "@/components/ProtectedRoute"
import Dashboard from "@/pages/Dashboard"

// In your router:
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### Database Queries

#### Fetching Data
```tsx
import { useSupabaseQuery } from "@/hooks/useSupabaseQuery"

function UsersList() {
  const { data: users, isLoading, error } = useSupabaseQuery({
    table: "users",
    select: "*",
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <ul>
      {users?.map((user) => (
        <li key={user.id}>{user.email}</li>
      ))}
    </ul>
  )
}
```

#### Mutations (Create, Update, Delete)
```tsx
import { useSupabaseMutation } from "@/hooks/useSupabaseQuery"

function CreateUser() {
  const mutation = useSupabaseMutation({
    table: "users",
    operation: "insert",
    invalidateQueries: ["users"],
  })

  const handleCreate = async () => {
    await mutation.mutateAsync({
      email: "new@example.com",
      name: "New User",
    })
  }

  return <button onClick={handleCreate}>Create User</button>
}
```

### File Storage

#### Upload Files
```tsx
import { useSupabaseStorage } from "@/hooks/useSupabaseStorage"

function FileUpload() {
  const { uploadFile, uploading, progress } = useSupabaseStorage()

  const handleUpload = async (file: File) => {
    try {
      const url = await uploadFile("avatars", file, `user-${Date.now()}.jpg`)
      console.log("File uploaded:", url)
    } catch (error) {
      console.error("Upload failed:", error)
    }
  }

  return (
    <div>
      <input
        type="file"
        onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])}
      />
      {uploading && <div>Uploading... {progress?.percentage}%</div>}
    </div>
  )
}
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Supabase Setup

1. **Create a Supabase Project:**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Wait for the database to be provisioned

2. **Get Your Credentials:**
   - Go to Settings > API
   - Copy your Project URL and anon/public key
   - Add them to your `.env` file

3. **Set Up Authentication:**
   - Go to Authentication > Providers
   - Enable email/password authentication
   - Enable OAuth providers you want to use (Google, GitHub, etc.)
   - Configure OAuth credentials for each provider

4. **Create Database Tables:**
   - Go to Table Editor
   - Create your tables
   - Set up Row Level Security (RLS) policies

5. **Set Up Storage (Optional):**
   - Go to Storage
   - Create buckets for file uploads
   - Configure bucket policies

### OAuth Provider Setup

For each OAuth provider you want to use:

1. **Create OAuth App:**
   - Go to your provider's developer console
   - Create a new OAuth application
   - Get your Client ID and Client Secret

2. **Configure in Supabase:**
   - Go to Authentication > Providers in Supabase
   - Enable the provider
   - Add your Client ID and Client Secret
   - Set redirect URL: `https://your-project.supabase.co/auth/v1/callback`

3. **Update Redirect URLs:**
   - Add your app's URL to allowed redirect URLs in your OAuth provider settings

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check

# Lint code
npm run lint
```

## 🎨 Styling

This boilerplate uses **Tailwind CSS** with a mobile-first approach. All components are designed to work seamlessly across devices.

### Responsive Design

- **Mobile-first:** Base styles target mobile devices
- **Breakpoints:** `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
- **Reusable Components:** Container, ResponsiveGrid, ResponsiveText, ResponsiveFlex

### Adding shadcn/ui Components

```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
```

## 🧪 Testing

(Testing setup can be added here when implemented)

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

The `dist/` folder will contain your production-ready files.

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository in Netlify
3. Add environment variables in Netlify dashboard
4. Set build command: `npm run build`
5. Set publish directory: `dist`
6. Deploy!

## 📖 Documentation

For more detailed documentation, see:
- [cursor.md](./cursor.md) - Comprehensive project documentation
- [React Documentation](https://react.dev)
- [Supabase Documentation](https://supabase.com/docs)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Supabase](https://supabase.com) for the amazing backend platform
- [shadcn/ui](https://ui.shadcn.com) for the beautiful component library
- [Vite](https://vitejs.dev) for the fast build tool
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework

---

**Happy coding! 🚀**
