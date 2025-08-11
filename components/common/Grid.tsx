"use client"

import { cn } from "@/lib/utils"

interface GridProps {
  children: React.ReactNode
  cols?: 1 | 2 | 3 | 4 | 5 | 6
  gap?: "sm" | "default" | "lg"
  responsive?: boolean
  className?: string
}

export function Grid({ 
  children, 
  cols = 3, 
  gap = "default", 
  responsive = true,
  className 
}: GridProps) {
  const colsClasses = {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-5",
    6: "grid-cols-6"
  }

  const gapClasses = {
    sm: "gap-4",
    default: "gap-6",
    lg: "gap-8"
  }

  const responsiveClasses = responsive ? {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
    6: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
  } : colsClasses

  return (
    <div className={cn(
      "grid",
      responsive ? responsiveClasses[cols] : colsClasses[cols],
      gapClasses[gap],
      className
    )}>
      {children}
    </div>
  )
}

export function AutoGrid({ 
  children, 
  minWidth = "280px",
  gap = "default",
  className 
}: {
  children: React.ReactNode
  minWidth?: string
  gap?: "sm" | "default" | "lg"
  className?: string
}) {
  const gapClasses = {
    sm: "gap-4",
    default: "gap-6",
    lg: "gap-8"
  }

  return (
    <div 
      className={cn("grid", gapClasses[gap], className)}
      style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${minWidth}, 1fr))` }}
    >
      {children}
    </div>
  )
}

export function MasonryGrid({ 
  children, 
  cols = 3,
  gap = "default",
  className 
}: {
  children: React.ReactNode
  cols?: 2 | 3 | 4
  gap?: "sm" | "default" | "lg"
  className?: string
}) {
  const colsClasses = {
    2: "columns-2",
    3: "columns-3",
    4: "columns-4"
  }

  const gapClasses = {
    sm: "gap-4",
    default: "gap-6",
    lg: "gap-8"
  }

  return (
    <div className={cn(
      colsClasses[cols],
      gapClasses[gap],
      "space-y-6",
      className
    )}>
      {children}
    </div>
  )
}