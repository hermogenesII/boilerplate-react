import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Database, FileText, Settings, LogOut } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { useNavigate } from "react-router-dom"
import { Layout } from "@/components/layout/Layout"
import { ThemeToggle } from "@/components/ThemeToggle"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"

/**
 * Dashboard Page Component
 * 
 * Authenticated user dashboard - shown after login.
 * Mobile-first responsive design.
 * 
 * TODO: Customize this dashboard for your project:
 * - Replace placeholder stats with real data from your database
 * - Add your project-specific features and sections
 * - Connect to your actual data using useSupabaseQuery hooks
 * - Update quick actions to match your app's functionality
 */
export default function Dashboard() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  /**
   * Handle sign out
   * Uses optimistic sign out from useAuth hook
   */
  const handleSignOut = async () => {
    try {
      await signOut()
      navigate("/", { replace: true })
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  return (
    <Layout showHeaderControls={false}>
      {/* Header Section - Mobile-first: Stack on mobile, horizontal on desktop */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6 md:py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Welcome back{user?.email ? `, ${user.email.split("@")[0]}` : ""}! Here's your overview.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto items-center">
              {/* Theme and Language Controls */}
              <div className="flex gap-2">
                <ThemeToggle />
                <LanguageSwitcher />
              </div>
              
              <Button variant="outline" className="w-full sm:w-auto">
                <Settings className="mr-2 w-4 h-4" />
                Settings
              </Button>
              <Button
                variant="outline"
                onClick={handleSignOut}
                className="w-full sm:w-auto"
              >
                <LogOut className="mr-2 w-4 h-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content - Mobile-first grid */}
      <section className="container mx-auto px-4 py-6 md:py-8">
        {/* Stats Grid - 1 column on mobile, 2 on tablet, 4 on desktop */}
        {/* TODO: Replace these placeholder stats with real data from your database */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Items</CardTitle>
              <Database className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">
                {/* TODO: Connect to your database table */}
                Example stat
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Files</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">
                {/* TODO: Use useSupabaseStorage to get file count */}
                Example stat
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Profile</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">--</div>
              <p className="text-xs text-muted-foreground">
                {/* TODO: Add profile completion logic */}
                Example stat
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Activity</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">--</div>
              <p className="text-xs text-muted-foreground">
                {/* TODO: Add activity tracking */}
                Example stat
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid - Stack on mobile, side-by-side on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Takes full width on mobile, 2/3 on desktop */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Your latest actions and updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <p>No recent activity</p>
                  <p className="text-sm mt-2">Start using the app to see activity here</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tasks and shortcuts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {/* TODO: Replace with your app's actual quick actions */}
                <Button variant="outline" className="w-full justify-start">
                  <Database className="mr-2 w-4 h-4" />
                  Example Action 1
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="mr-2 w-4 h-4" />
                  Example Action 2
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="mr-2 w-4 h-4" />
                  Example Action 3
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Takes full width on mobile, 1/3 on desktop */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile</CardTitle>
                <CardDescription>
                  Your account information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">
                      {user?.email ?? "Not available"}
                    </p>
                  </div>
                  <Button variant="outline" className="w-full">
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  )
}

