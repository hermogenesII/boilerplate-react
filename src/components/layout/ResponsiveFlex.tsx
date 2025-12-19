import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

/**
 * ResponsiveFlex Component
 * Reusable responsive flex container
 * Mobile-first: Default direction for mobile, changes on larger screens
 */
interface ResponsiveFlexProps {
  children: ReactNode
  className?: string
  /**
   * Flex direction
   * - col: Column (stack vertically) - default for mobile
   * - row: Row (horizontal)
   */
  direction?: "col" | "row"
  /**
   * Responsive direction overrides
   * Changes direction at specific breakpoints
   */
  responsive?: {
    sm?: "col" | "row"
    md?: "col" | "row"
    lg?: "col" | "row"
    xl?: "col" | "row"
  }
  /**
   * Alignment
   */
  align?: "start" | "center" | "end" | "stretch" | "baseline"
  /**
   * Justify content
   */
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly"
  /**
   * Gap between items
   */
  gap?: "sm" | "md" | "lg" | "xl"
  /**
   * Wrap items
   */
  wrap?: boolean
}

const gapClasses = {
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
  xl: "gap-8",
}

const alignClasses = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
}

const justifyClasses = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
}

/**
 * Responsive flex container component
 * 
 * @example
 * <ResponsiveFlex 
 *   direction="col" 
 *   responsive={{ sm: "row" }}
 *   align="center"
 *   justify="between"
 *   gap="md"
 * >
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 * </ResponsiveFlex>
 */
export function ResponsiveFlex({
  children,
  className,
  direction = "col",
  responsive,
  align,
  justify,
  gap = "md",
  wrap = false,
}: ResponsiveFlexProps) {
  const directionClasses = [
    `flex-${direction}`,
    responsive?.sm && `sm:flex-${responsive.sm}`,
    responsive?.md && `md:flex-${responsive.md}`,
    responsive?.lg && `lg:flex-${responsive.lg}`,
    responsive?.xl && `xl:flex-${responsive.xl}`,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <div
      className={cn(
        "flex",
        directionClasses,
        align && alignClasses[align],
        justify && justifyClasses[justify],
        gapClasses[gap],
        wrap && "flex-wrap",
        className
      )}
    >
      {children}
    </div>
  )
}

