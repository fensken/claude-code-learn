"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const planVariants = cva(
  "ring-foreground/10 bg-card text-card-foreground rounded-lg ring-1 overflow-hidden group/plan",
  {
    variants: {
      variant: {
        default: "",
        muted: "bg-muted/50 ring-muted-foreground/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

interface PlanProps
  extends React.ComponentProps<"div">,
    VariantProps<typeof planVariants> {}

function Plan({ className, variant, ...props }: PlanProps) {
  return (
    <div
      data-slot="plan"
      className={cn(planVariants({ variant, className }))}
      {...props}
    />
  )
}

function PlanHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="plan-header"
      className={cn(
        "flex items-center gap-2 border-b border-border/50 px-3 py-2",
        className
      )}
      {...props}
    />
  )
}

function PlanTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="plan-title"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  )
}

function PlanDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="plan-description"
      className={cn("text-muted-foreground text-xs/relaxed", className)}
      {...props}
    />
  )
}

function PlanContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="plan-content"
      className={cn("flex flex-col", className)}
      {...props}
    />
  )
}

function PlanFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="plan-footer"
      className={cn(
        "flex items-center gap-2 border-t border-border/50 px-3 py-2 text-xs text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

const planItemVariants = cva(
  "flex items-start gap-3 px-3 py-2 text-xs/relaxed transition-colors",
  {
    variants: {
      status: {
        pending: "text-muted-foreground",
        "in-progress": "text-foreground bg-primary/5",
        completed: "text-muted-foreground",
      },
    },
    defaultVariants: {
      status: "pending",
    },
  }
)

interface PlanItemProps
  extends React.ComponentProps<"div">,
    VariantProps<typeof planItemVariants> {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}

function PlanItem({
  className,
  status,
  checked,
  onCheckedChange,
  children,
  ...props
}: PlanItemProps) {
  const isCompleted = status === "completed" || checked

  return (
    <div
      data-slot="plan-item"
      data-status={status}
      data-checked={isCompleted}
      className={cn(planItemVariants({ status, className }))}
      {...props}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={isCompleted}
        onClick={() => onCheckedChange?.(!isCompleted)}
        className={cn(
          "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          isCompleted
            ? "border-primary bg-primary text-primary-foreground"
            : status === "in-progress"
              ? "border-primary bg-primary/20"
              : "border-muted-foreground/30 hover:border-muted-foreground/50"
        )}
      >
        {isCompleted && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-2.5"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
        {status === "in-progress" && !isCompleted && (
          <span className="size-1.5 animate-pulse rounded-full bg-primary" />
        )}
      </button>
      <span className={cn(isCompleted && "line-through opacity-60")}>
        {children}
      </span>
    </div>
  )
}

function PlanProgress({
  className,
  value,
  max = 100,
  ...props
}: React.ComponentProps<"div"> & { value: number; max?: number }) {
  const percentage = Math.round((value / max) * 100)

  return (
    <div
      data-slot="plan-progress"
      className={cn("flex items-center gap-2", className)}
      {...props}
    >
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-xs tabular-nums text-muted-foreground">
        {percentage}%
      </span>
    </div>
  )
}

export {
  Plan,
  PlanHeader,
  PlanTitle,
  PlanDescription,
  PlanContent,
  PlanFooter,
  PlanItem,
  PlanProgress,
  planVariants,
  planItemVariants,
}
