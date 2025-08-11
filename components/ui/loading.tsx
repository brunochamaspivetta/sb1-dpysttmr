"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface LoadingProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "default" | "lg"
  variant?: "spinner" | "dots" | "pulse" | "bars"
  text?: string
}

const Loading = React.forwardRef<HTMLDivElement, LoadingProps>(
  ({ className, size = "default", variant = "spinner", text, ...props }, ref) => {
    const sizeClasses = {
      sm: "h-4 w-4",
      default: "h-6 w-6",
      lg: "h-8 w-8",
    }

    const renderSpinner = () => (
      <svg
        className={cn("animate-spin", sizeClasses[size])}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    )

    const renderDots = () => (
      <div className="flex space-x-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              "rounded-full bg-current animate-bounce",
              size === "sm" ? "h-1 w-1" : size === "lg" ? "h-2 w-2" : "h-1.5 w-1.5"
            )}
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    )

    const renderPulse = () => (
      <div
        className={cn(
          "rounded-full bg-current animate-pulse",
          sizeClasses[size]
        )}
      />
    )

    const renderBars = () => (
      <div className="flex space-x-1 items-end">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "bg-current animate-bounce",
              size === "sm" ? "w-0.5" : size === "lg" ? "w-1" : "w-0.5",
              size === "sm" ? "h-2" : size === "lg" ? "h-4" : "h-3"
            )}
            style={{ 
              animationDelay: `${i * 0.1}s`,
              height: `${Math.random() * 50 + 50}%`
            }}
          />
        ))}
      </div>
    )

    const renderVariant = () => {
      switch (variant) {
        case "dots":
          return renderDots()
        case "pulse":
          return renderPulse()
        case "bars":
          return renderBars()
        default:
          return renderSpinner()
      }
    }

    return (
      <div
        ref={ref}
        className={cn("flex items-center justify-center", className)}
        {...props}
      >
        <div className="flex flex-col items-center space-y-2">
          <div className="text-neutral-600">
            {renderVariant()}
          </div>
          {text && (
            <p className="text-sm text-neutral-600 animate-pulse">
              {text}
            </p>
          )}
        </div>
      </div>
    )
  }
)
Loading.displayName = "Loading"

export { Loading }