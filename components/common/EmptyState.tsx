"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
    variant?: "default" | "outline" | "ghost"
  }
  className?: string
  size?: "sm" | "default" | "lg"
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  size = "default"
}: EmptyStateProps) {
  const sizeClasses = {
    sm: "py-8",
    default: "py-12",
    lg: "py-16"
  }

  const iconSizeClasses = {
    sm: "h-8 w-8",
    default: "h-12 w-12",
    lg: "h-16 w-16"
  }

  return (
    <Card className={cn("border-dashed border-2 border-neutral-300", className)}>
      <CardContent className={cn("text-center", sizeClasses[size])}>
        {icon && (
          <div className={cn("mx-auto mb-4 text-neutral-400", iconSizeClasses[size])}>
            {icon}
          </div>
        )}
        
        <h3 className={cn(
          "font-semibold text-neutral-900 mb-2",
          size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-lg"
        )}>
          {title}
        </h3>
        
        {description && (
          <p className={cn(
            "text-neutral-600 mb-6",
            size === "sm" ? "text-sm" : "text-base"
          )}>
            {description}
          </p>
        )}
        
        {action && (
          <Button
            onClick={action.onClick}
            variant={action.variant || "default"}
            size={size === "sm" ? "sm" : "default"}
          >
            {action.label}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}