import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

/**
 * ResponsiveText Component
 * Reusable responsive text with mobile-first sizing
 * Mobile-first: Base size for mobile, scales up on larger screens
 */
interface ResponsiveTextProps {
  children: ReactNode
  className?: string
  /**
   * Text size variant
   * - xs: Extra small
   * - sm: Small
   * - base: Base (default)
   * - lg: Large
   * - xl: Extra large
   * - 2xl: 2X large
   * - 3xl: 3X large
   * - 4xl: 4X large
   * - 5xl: 5X large
   * - 6xl: 6X large
   * - 7xl: 7X large
   */
  size?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl"
  /**
   * Responsive size overrides for different breakpoints
   */
  responsive?: {
    sm?: ResponsiveTextProps["size"]
    md?: ResponsiveTextProps["size"]
    lg?: ResponsiveTextProps["size"]
    xl?: ResponsiveTextProps["size"]
    "2xl"?: ResponsiveTextProps["size"]
  }
  /**
   * HTML tag to render
   */
  as?: "p" | "span" | "div" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  /**
   * Font weight
   */
  weight?: "normal" | "medium" | "semibold" | "bold"
}

const sizeClasses = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  "5xl": "text-5xl",
  "6xl": "text-6xl",
  "7xl": "text-7xl",
}

const weightClasses = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
}

/**
 * Responsive text component
 * 
 * @example
 * <ResponsiveText 
 *   as="h1" 
 *   size="4xl" 
 *   responsive={{ sm: "5xl", md: "6xl", lg: "7xl" }}
 *   weight="bold"
 * >
 *   Heading
 * </ResponsiveText>
 */
const responsiveSizeClasses: Record<string, Record<string, string>> = {
  sm: {
    xs: "sm:text-xs",
    sm: "sm:text-sm",
    base: "sm:text-base",
    lg: "sm:text-lg",
    xl: "sm:text-xl",
    "2xl": "sm:text-2xl",
    "3xl": "sm:text-3xl",
    "4xl": "sm:text-4xl",
    "5xl": "sm:text-5xl",
    "6xl": "sm:text-6xl",
    "7xl": "sm:text-7xl",
  },
  md: {
    xs: "md:text-xs",
    sm: "md:text-sm",
    base: "md:text-base",
    lg: "md:text-lg",
    xl: "md:text-xl",
    "2xl": "md:text-2xl",
    "3xl": "md:text-3xl",
    "4xl": "md:text-4xl",
    "5xl": "md:text-5xl",
    "6xl": "md:text-6xl",
    "7xl": "md:text-7xl",
  },
  lg: {
    xs: "lg:text-xs",
    sm: "lg:text-sm",
    base: "lg:text-base",
    lg: "lg:text-lg",
    xl: "lg:text-xl",
    "2xl": "lg:text-2xl",
    "3xl": "lg:text-3xl",
    "4xl": "lg:text-4xl",
    "5xl": "lg:text-5xl",
    "6xl": "lg:text-6xl",
    "7xl": "lg:text-7xl",
  },
  xl: {
    xs: "xl:text-xs",
    sm: "xl:text-sm",
    base: "xl:text-base",
    lg: "xl:text-lg",
    xl: "xl:text-xl",
    "2xl": "xl:text-2xl",
    "3xl": "xl:text-3xl",
    "4xl": "xl:text-4xl",
    "5xl": "xl:text-5xl",
    "6xl": "xl:text-6xl",
    "7xl": "xl:text-7xl",
  },
  "2xl": {
    xs: "2xl:text-xs",
    sm: "2xl:text-sm",
    base: "2xl:text-base",
    lg: "2xl:text-lg",
    xl: "2xl:text-xl",
    "2xl": "2xl:text-2xl",
    "3xl": "2xl:text-3xl",
    "4xl": "2xl:text-4xl",
    "5xl": "2xl:text-5xl",
    "6xl": "2xl:text-6xl",
    "7xl": "2xl:text-7xl",
  },
}

export function ResponsiveText({
  children,
  className,
  size = "base",
  responsive,
  as: Component = "p",
  weight,
}: ResponsiveTextProps) {
  const responsiveClasses = [
    responsive?.sm && responsiveSizeClasses.sm[responsive.sm],
    responsive?.md && responsiveSizeClasses.md[responsive.md],
    responsive?.lg && responsiveSizeClasses.lg[responsive.lg],
    responsive?.xl && responsiveSizeClasses.xl[responsive.xl],
    responsive?.["2xl"] && responsiveSizeClasses["2xl"][responsive["2xl"]],
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <Component
      className={cn(
        sizeClasses[size],
        responsiveClasses,
        weight && weightClasses[weight],
        className
      )}
    >
      {children}
    </Component>
  )
}

