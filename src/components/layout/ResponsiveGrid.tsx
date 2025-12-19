import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

/**
 * ResponsiveGrid Component
 * Reusable responsive grid with mobile-first breakpoints
 * Mobile-first: 1 column on mobile, adapts to more columns on larger screens
 */
interface ResponsiveGridProps {
  children: ReactNode
  className?: string
  /**
   * Column configuration for different breakpoints
   * Format: { mobile: 1, sm?: 2, md?: 3, lg?: 4, xl?: 5, "2xl"?: 6 }
   */
  cols?: {
    mobile?: number
    sm?: number
    md?: number
    lg?: number
    xl?: number
    "2xl"?: number
  }
  /**
   * Gap between grid items
   * - sm: Small gap (0.5rem)
   * - md: Medium gap (1rem)
   * - lg: Large gap (1.5rem)
   * - xl: Extra large gap (2rem)
   */
  gap?: "sm" | "md" | "lg" | "xl"
}

const gapClasses = {
  sm: "gap-2 sm:gap-3 md:gap-4",
  md: "gap-4 sm:gap-5 md:gap-6",
  lg: "gap-6 sm:gap-7 md:gap-8",
  xl: "gap-8 sm:gap-10 md:gap-12",
}

/**
 * Responsive grid component
 * 
 * @example
 * <ResponsiveGrid cols={{ mobile: 1, sm: 2, lg: 3 }} gap="md">
 *   <Card>Item 1</Card>
 *   <Card>Item 2</Card>
 * </ResponsiveGrid>
 */
const gridColsClasses: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
  7: "grid-cols-7",
  8: "grid-cols-8",
  9: "grid-cols-9",
  10: "grid-cols-10",
  11: "grid-cols-11",
  12: "grid-cols-12",
}

const responsiveGridColsClasses: Record<string, Record<number, string>> = {
  sm: {
    1: "sm:grid-cols-1",
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-4",
    5: "sm:grid-cols-5",
    6: "sm:grid-cols-6",
  },
  md: {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
    5: "md:grid-cols-5",
    6: "md:grid-cols-6",
  },
  lg: {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6",
  },
  xl: {
    1: "xl:grid-cols-1",
    2: "xl:grid-cols-2",
    3: "xl:grid-cols-3",
    4: "xl:grid-cols-4",
    5: "xl:grid-cols-5",
    6: "xl:grid-cols-6",
  },
  "2xl": {
    1: "2xl:grid-cols-1",
    2: "2xl:grid-cols-2",
    3: "2xl:grid-cols-3",
    4: "2xl:grid-cols-4",
    5: "2xl:grid-cols-5",
    6: "2xl:grid-cols-6",
  },
}

export function ResponsiveGrid({
  children,
  className,
  cols = { mobile: 1, sm: 2, lg: 3 },
  gap = "md",
}: ResponsiveGridProps) {
  const gridCols = [
    cols.mobile && gridColsClasses[cols.mobile],
    cols.sm && responsiveGridColsClasses.sm[cols.sm],
    cols.md && responsiveGridColsClasses.md[cols.md],
    cols.lg && responsiveGridColsClasses.lg[cols.lg],
    cols.xl && responsiveGridColsClasses.xl[cols.xl],
    cols["2xl"] && responsiveGridColsClasses["2xl"][cols["2xl"]],
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <div
      className={cn(
        "grid",
        gridCols || "grid-cols-1",
        gapClasses[gap],
        className
      )}
    >
      {children}
    </div>
  )
}

