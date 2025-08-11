"use client"

import { cn } from "@/lib/utils"

interface ContainerProps {
  children: React.ReactNode
  size?: "sm" | "default" | "lg" | "xl" | "full"
  className?: string
}

export function Container({ children, size = "default", className }: ContainerProps) {
  const sizeClasses = {
    sm: "max-w-3xl",
    default: "max-w-5xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
    full: "max-w-none"
  }

  return (
    <div className={cn(
      "mx-auto px-4 sm:px-6 lg:px-8",
      sizeClasses[size],
      className
    )}>
      {children}
    </div>
  )
}

export function Section({ 
  children, 
  className,
  background = "default"
}: { 
  children: React.ReactNode
  className?: string
  background?: "default" | "muted" | "gradient" | "glass"
}) {
  const backgroundClasses = {
    default: "bg-white",
    muted: "bg-neutral-50",
    gradient: "gradient-primary",
    glass: "glass"
  }

  return (
    <section className={cn(
      "py-12 lg:py-16",
      backgroundClasses[background],
      className
    )}>
      {children}
    </section>
  )
}