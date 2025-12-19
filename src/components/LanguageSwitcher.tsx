import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Globe, Check } from "lucide-react"

/**
 * Supported Languages
 */
const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "ko", name: "한국어", flag: "🇰🇷" },
  // TODO: Add more languages
  // { code: "es", name: "Español", flag: "🇪🇸" },
  // { code: "fr", name: "Français", flag: "🇫🇷" },
] as const

/**
 * LanguageSwitcher Component
 * 
 * Dropdown menu component for switching between languages.
 * Shows all available languages in a dropdown menu.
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
  
  // Get current language, handling language codes like "en-US" -> "en"
  const currentLangCode = i18n.language.split("-")[0] || i18n.language
  const currentLang = languages.find((lang) => lang.code === currentLangCode) || languages[0]

  /**
   * Switch to selected language
   */
  const switchLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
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
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[150px]">
        {languages.map((lang) => {
          // Handle language codes like "en-US" -> "en"
          const currentLangCode = i18n.language.split("-")[0] || i18n.language
          const isSelected = lang.code === currentLangCode
          return (
            <DropdownMenuItem
              key={lang.code}
              onClick={() => switchLanguage(lang.code)}
              className="cursor-pointer"
            >
              <span className="flex items-center gap-2 w-full">
                <span className="text-lg">{lang.flag}</span>
                <span className="flex-1">{lang.name}</span>
                {isSelected && (
                  <Check className="h-4 w-4 text-primary" />
                )}
              </span>
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

