import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, CheckCircle2, Zap, Shield, Database, Code } from "lucide-react"
import { ThemeToggle } from "@/components/ThemeToggle"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"

/**
 * Landing Page Component
 * 
 * Mobile-first responsive design for your application's landing page.
 * TODO: Customize this page with your project's branding, features, and content.
 */
export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with Theme and Language Controls - Mobile-first: Top right */}
      <header className="container mx-auto px-4 py-4 flex justify-end gap-2">
        <ThemeToggle />
        <LanguageSwitcher />
      </header>
      {/* Hero Section - Mobile-first: Stack vertically on mobile, horizontal on desktop */}
      <section className="container mx-auto px-4 py-12 md:py-20 lg:py-24">
        <div className="flex flex-col items-center text-center space-y-6 md:space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Zap className="w-4 h-4" />
            <span>Production Ready</span>
          </div>

          {/* Main Heading - Responsive text sizes */}
          {/* TODO: Customize this heading for your project */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Welcome to Your App
            <br />
            <span className="text-primary">Get Started Today</span>
          </h1>

          {/* Description */}
          {/* TODO: Customize this description for your project */}
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl md:text-2xl">
            Build amazing things with our modern platform. Get started in minutes 
            with authentication, database, and storage built-in.
          </p>

          {/* CTA Buttons - Stack on mobile, side-by-side on desktop */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/signup">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
              <Link to="/login">
                Sign In
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section - Mobile-first grid */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
            Everything You Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built with modern tools and best practices for rapid development
          </p>
        </div>

        {/* Features Grid - 1 column on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature Card 1 */}
          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Authentication</CardTitle>
              <CardDescription>
                Complete auth flow with Supabase including login, signup, 
                password reset, and session management
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Email & Password</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Protected Routes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Session Management</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Feature Card 2 */}
          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Database & Storage</CardTitle>
              <CardDescription>
                PostgreSQL database with real-time subscriptions and 
                file storage capabilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>PostgreSQL Database</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>File Storage</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Real-time Updates</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Feature Card 3 */}
          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Code className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Modern Stack</CardTitle>
              <CardDescription>
                Built with TypeScript, React 19, TanStack Query, Zustand, 
                and Tailwind CSS
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>TypeScript</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>React 19</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Mobile-First Design</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tech Stack Section */}
      {/* TODO: Customize or remove this section based on your needs */}
      <section className="container mx-auto px-4 py-12 md:py-20 bg-muted/50 rounded-lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Built With Modern Technology
          </h2>
          <p className="text-lg text-muted-foreground">
            Powered by industry-leading tools and frameworks
          </p>
        </div>

        {/* Tech Grid - Responsive columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {[
            "React 19",
            "TypeScript",
            "Vite",
            "Supabase",
            "Tailwind CSS",
            "shadcn/ui",
            "TanStack Query",
            "Zustand",
            "React Router",
            "React Hook Form",
            "Zod",
            "Lucide Icons",
          ].map((tech) => (
            <div
              key={tech}
              className="flex items-center justify-center p-4 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors"
            >
              <span className="text-sm font-medium text-center">{tech}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      {/* TODO: Customize CTA section for your project */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <Card className="border-2">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl sm:text-4xl mb-4">
              Ready to Get Started?
            </CardTitle>
            <CardDescription className="text-lg">
              Join thousands of users building amazing things
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/signup">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/login">
                Sign In
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

