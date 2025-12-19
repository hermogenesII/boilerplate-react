import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"
import { isSupabaseConfigured } from "@/lib/supabase"
import type { OAuthProvider } from "@/stores/authStore"
import { Loader2 } from "lucide-react"
import { useState } from "react"

/**
 * OAuth Provider Configuration
 * 
 * Maps provider names to display information and icons
 */
const oauthProviders: Record<
  OAuthProvider,
  { name: string; icon?: React.ReactNode; color?: string }
> = {
  google: { name: "Google", color: "#4285F4" },
  github: { name: "GitHub", color: "#24292e" },
  apple: { name: "Apple", color: "#000000" },
  facebook: { name: "Facebook", color: "#1877F2" },
  twitter: { name: "Twitter", color: "#1DA1F2" },
  discord: { name: "Discord", color: "#5865F2" },
  azure: { name: "Azure", color: "#0078D4" },
  bitbucket: { name: "Bitbucket", color: "#0052CC" },
  gitlab: { name: "GitLab", color: "#FC6D26" },
  keycloak: { name: "Keycloak", color: "#4690FF" },
  linkedin: { name: "LinkedIn", color: "#0077B5" },
  notion: { name: "Notion", color: "#000000" },
  twitch: { name: "Twitch", color: "#9146FF" },
  slack: { name: "Slack", color: "#4A154B" },
  spotify: { name: "Spotify", color: "#1DB954" },
  workos: { name: "WorkOS", color: "#6363F1" },
  zoom: { name: "Zoom", color: "#2D8CFF" },
}

/**
 * OAuthButton Component
 * 
 * Button for signing in with OAuth providers (Google, GitHub, etc.)
 * Mobile-first responsive design with loading states.
 * 
 * @example
 * <OAuthButton provider="google" onSuccess={() => navigate('/dashboard')} />
 * <OAuthButton provider="github" />
 */
interface OAuthButtonProps {
  /**
   * OAuth provider to use (google, github, apple, etc.)
   */
  provider: OAuthProvider
  /**
   * Callback when OAuth sign-in is initiated (before redirect)
   */
  onSuccess?: () => void
  /**
   * Callback when OAuth sign-in fails
   */
  onError?: (error: Error) => void
  /**
   * Custom redirect URL (defaults to /dashboard)
   */
  redirectTo?: string
  /**
   * Button variant (defaults to "outline")
   */
  variant?: "default" | "outline" | "secondary" | "ghost"
  /**
   * Button size (defaults to "default")
   */
  size?: "default" | "sm" | "lg" | "icon"
  /**
   * Custom className
   */
  className?: string
  /**
   * Show full provider name or just icon (defaults to true)
   */
  showLabel?: boolean
}

export function OAuthButton({
  provider,
  onSuccess,
  onError,
  redirectTo,
  variant = "outline",
  size = "default",
  className,
  showLabel = true,
}: OAuthButtonProps) {
  const { signInWithOAuth, loading } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const providerConfig = oauthProviders[provider]

  /**
   * Handle OAuth sign-in
   * Redirects to OAuth provider, then back to the app
   */
  const handleOAuthSignIn = async () => {
    setIsLoading(true)

    try {
      if (!isSupabaseConfigured) {
        throw new Error(
          "OAuth requires Supabase configuration. Please configure your Supabase credentials."
        )
      }

      await signInWithOAuth(provider, redirectTo)
      onSuccess?.()
      // Note: User will be redirected to OAuth provider, so we don't reset loading here
      // The redirect happens automatically via Supabase
    } catch (error) {
      setIsLoading(false)
      const err = error instanceof Error ? error : new Error("OAuth sign-in failed")
      onError?.(err)
    }
  }

  const isDisabled = !isSupabaseConfigured || loading || isLoading

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleOAuthSignIn}
      disabled={isDisabled}
      className={`w-full ${className || ""}`}
      style={
        providerConfig.color && variant === "outline"
          ? { borderColor: providerConfig.color }
          : undefined
      }
    >
      {isLoading || loading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {showLabel && "Connecting..."}
        </>
      ) : (
        <>
          {/* Provider icon placeholder - you can add actual icons here */}
          {showLabel && (
            <span className="mr-2">
              Continue with {providerConfig.name}
            </span>
          )}
          {!showLabel && <span>{providerConfig.name}</span>}
        </>
      )}
    </Button>
  )
}

/**
 * OAuthButtonGroup Component
 * 
 * Displays multiple OAuth buttons in a vertical stack.
 * Mobile-first: Full width buttons that stack vertically.
 * 
 * @example
 * <OAuthButtonGroup providers={['google', 'github']} />
 */
interface OAuthButtonGroupProps {
  /**
   * Array of OAuth providers to display
   */
  providers: OAuthProvider[]
  /**
   * Callback when OAuth sign-in is initiated
   */
  onSuccess?: () => void
  /**
   * Callback when OAuth sign-in fails
   */
  onError?: (error: Error) => void
  /**
   * Custom redirect URL
   */
  redirectTo?: string
  /**
   * Show divider between OAuth and email/password forms
   */
  showDivider?: boolean
}

export function OAuthButtonGroup({
  providers,
  onSuccess,
  onError,
  redirectTo,
  showDivider = true,
}: OAuthButtonGroupProps) {
  return (
    <div className="space-y-3">
      {providers.map((provider) => (
        <OAuthButton
          key={provider}
          provider={provider}
          onSuccess={onSuccess}
          onError={onError}
          redirectTo={redirectTo}
        />
      ))}
      {showDivider && providers.length > 0 && (
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

