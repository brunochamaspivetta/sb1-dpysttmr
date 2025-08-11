"use client"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface StatusIndicatorProps {
  status: "online" | "offline" | "warning" | "error" | "success" | "pending"
  label?: string
  size?: "sm" | "default" | "lg"
  showDot?: boolean
  className?: string
}

export function StatusIndicator({ 
  status, 
  label, 
  size = "default", 
  showDot = true,
  className 
}: StatusIndicatorProps) {
  const statusConfig = {
    online: {
      color: "bg-success-500",
      badgeVariant: "success" as const,
      label: label || "Online"
    },
    offline: {
      color: "bg-neutral-400",
      badgeVariant: "secondary" as const,
      label: label || "Offline"
    },
    warning: {
      color: "bg-warning-500",
      badgeVariant: "warning" as const,
      label: label || "Atenção"
    },
    error: {
      color: "bg-error-500",
      badgeVariant: "destructive" as const,
      label: label || "Erro"
    },
    success: {
      color: "bg-success-500",
      badgeVariant: "success" as const,
      label: label || "Sucesso"
    },
    pending: {
      color: "bg-accent-500",
      badgeVariant: "info" as const,
      label: label || "Pendente"
    }
  }

  const config = statusConfig[status]
  
  const dotSizeClasses = {
    sm: "h-2 w-2",
    default: "h-2.5 w-2.5",
    lg: "h-3 w-3"
  }

  if (showDot && !label) {
    return (
      <div className={cn("relative", className)}>
        <div
          className={cn(
            "rounded-full",
            config.color,
            dotSizeClasses[size],
            status === "pending" && "animate-pulse"
          )}
        />
        {status === "online" && (
          <div className={cn(
            "absolute inset-0 rounded-full animate-ping",
            config.color,
            "opacity-75"
          )} />
        )}
      </div>
    )
  }

  return (
    <Badge 
      variant={config.badgeVariant} 
      size={size}
      className={cn(className)}
    >
      {showDot && (
        <div
          className={cn(
            "rounded-full mr-1.5",
            config.color,
            size === "sm" ? "h-1.5 w-1.5" : "h-2 w-2",
            status === "pending" && "animate-pulse"
          )}
        />
      )}
      {config.label}
    </Badge>
  )
}

export function ConnectionStatus({ isOnline }: { isOnline: boolean }) {
  return (
    <StatusIndicator
      status={isOnline ? "online" : "offline"}
      label={isOnline ? "Conectado" : "Desconectado"}
      size="sm"
    />
  )
}

export function SyncStatus({ 
  isSyncing, 
  lastSync 
}: { 
  isSyncing: boolean
  lastSync?: Date 
}) {
  if (isSyncing) {
    return (
      <StatusIndicator
        status="pending"
        label="Sincronizando..."
        size="sm"
      />
    )
  }

  return (
    <StatusIndicator
      status="success"
      label={lastSync ? `Sincronizado ${lastSync.toLocaleTimeString('pt-BR')}` : "Sincronizado"}
      size="sm"
    />
  )
}