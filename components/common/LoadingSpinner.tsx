"use client"

import { cn } from "@/lib/utils"
import { Loading } from "@/components/ui/loading"

interface LoadingSpinnerProps {
  size?: "sm" | "default" | "lg"
  variant?: "spinner" | "dots" | "pulse" | "bars"
  text?: string
  className?: string
  fullScreen?: boolean
}

export function LoadingSpinner({ 
  size = "default", 
  variant = "spinner", 
  text, 
  className,
  fullScreen = false 
}: LoadingSpinnerProps) {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        <div className="text-center">
          <Loading size={size} variant={variant} text={text} className={className} />
        </div>
      </div>
    )
  }

  return (
    <div className={cn("flex items-center justify-center p-8", className)}>
      <Loading size={size} variant={variant} text={text} />
    </div>
  )
}

export function PageLoader({ text = "Carregando..." }: { text?: string }) {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-4">
          <Loading size="lg" variant="spinner" />
        </div>
        <p className="text-neutral-600 font-medium">{text}</p>
      </div>
    </div>
  )
}

export function ComponentLoader({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse space-y-4", className)}>
      <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
      <div className="h-4 bg-neutral-200 rounded w-1/2"></div>
      <div className="h-4 bg-neutral-200 rounded w-5/6"></div>
    </div>
  )
}