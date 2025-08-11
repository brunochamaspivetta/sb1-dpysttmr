"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary-500 text-white shadow-soft hover:bg-primary-600",
        secondary:
          "border-transparent bg-secondary-500 text-white shadow-soft hover:bg-secondary-600",
        destructive:
          "border-transparent bg-error-500 text-white shadow-soft hover:bg-error-600",
        outline: 
          "border-neutral-300 text-neutral-700 bg-white hover:bg-neutral-50",
        success:
          "border-transparent bg-success-500 text-white shadow-soft hover:bg-success-600",
        warning:
          "border-transparent bg-warning-500 text-white shadow-soft hover:bg-warning-600",
        info:
          "border-transparent bg-accent-500 text-white shadow-soft hover:bg-accent-600",
        ghost:
          "border-transparent bg-neutral-100 text-neutral-700 hover:bg-neutral-200",
        gradient:
          "border-transparent gradient-primary text-white shadow-soft hover:shadow-medium",
        glass:
          "glass border-white/20 text-neutral-700 hover:bg-white/90",
      },
      size: {
        default: "px-2.5 py-0.5 text-xs",
        sm: "px-2 py-0.5 text-xs rounded-md",
        lg: "px-3 py-1 text-sm rounded-lg",
        xl: "px-4 py-1.5 text-base rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  icon?: React.ReactNode
  removable?: boolean
  onRemove?: () => void
}

function Badge({ 
  className, 
  variant, 
  size, 
  icon, 
  removable, 
  onRemove, 
  children, 
  ...props 
}: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {icon && <span className="mr-1">{icon}</span>}
      {children}
      {removable && onRemove && (
        <button
          onClick={onRemove}
          className="ml-1 hover:bg-black/10 rounded-full p-0.5 transition-colors"
          type="button"
        >
          <svg
            className="h-3 w-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  )
}

export { Badge, badgeVariants }