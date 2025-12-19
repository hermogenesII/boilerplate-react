import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"

/**
 * Supported Languages
 */
const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  // TODO: Add more languages
  // { code: "fr", name: "Français", flag: "🇫🇷" },
  // { code: "de", name: "Deutsch", flag: "🇩🇪" },
] as const

/**
 * LanguageSwitcher Component
 * 
 * Dropdown/button component for switching between languages.
 * Mobile-first responsive design.
 * 
 * @example
 * <LanguageSwitcher />
 * <LanguageSwitcher variant="outline" />
 */
interface LanguageSwitcherProps {
  /**
   * Button variant (defaults to "ghost")
   */
  variant?: "default" | "outline" | "ghost" | "secondary"
  /**
   * Button size (defaults to "default")
   */
  size?: "default" | "sm" | "lg" | "icon"
  /**
   * Show language name or just flag (defaults to true)
   */
  showLabel?: boolean
  /**
   * Custom className
   */
  className?: string
}

export function LanguageSwitcher({
  variant = "ghost",
  size = "default",
  showLabel = true,
  className,
}: LanguageSwitcherProps) {
  const { i18n } = useTranslation()
  const currentLang = languages.find((lang) => lang.code === i18n.language) || languages[0]

  /**
   * Switch to next language (cycles through available languages)
   */
  const switchLanguage = () => {
    const currentIndex = languages.findIndex((lang) => lang.code === i18n.language)
    const nextIndex = (currentIndex + 1) % languages.length
    i18n.changeLanguage(languages[nextIndex].code)
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={switchLanguage}
      className={className}
      aria-label={`Switch language. Current: ${currentLang.name}`}
    >
      <Globe className="mr-2 h-4 w-4" />
      {showLabel && (
        <span className="flex items-center gap-1">
          <span>{currentLang.flag}</span>
          <span className="hidden sm:inline">{currentLang.name}</span>
        </span>
      )}
      {!showLabel && <span>{currentLang.flag}</span>}
    </Button>
  )
}

