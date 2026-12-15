"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular" | "card";
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export function Skeleton({
  className,
  variant = "text",
  width,
  height,
  lines = 1,
  ...props
}: SkeletonProps) {
  const baseStyles = "animate-pulse bg-neutral-200 rounded";

  const variants = {
    text: "h-4 w-full",
    circular: "rounded-full",
    rectangular: "rounded-xl",
    card: "rounded-2xl",
  };

  if (variant === "text" && lines > 1) {
    return (
      <div className={cn("space-y-3", className)} {...props}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(baseStyles, variants.text, i === lines - 1 && "w-3/4")}
            style={{ width: i === lines - 1 ? "75%" : "100%" }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(baseStyles, variants[variant], className)}
      style={{ width, height }}
      {...props}
    />
  );
}

export function TripCardSkeleton() {
  return (
    <div className="group relative rounded-2xl overflow-hidden bg-white shadow-card">
      <Skeleton variant="rectangular" className="aspect-[16/10] sm:aspect-[4/3]" />
      <div className="space-y-3 p-4 sm:p-5">
        <Skeleton variant="text" className="w-1/3" />
        <Skeleton variant="text" lines={2} />
        <div className="flex items-center justify-between pt-2">
          <Skeleton variant="text" className="w-24 h-6" />
          <Skeleton variant="circular" className="w-10 h-10" />
        </div>
      </div>
    </div>
  );
}

export function TripDetailSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton variant="rectangular" className="aspect-video w-full" />
      <div className="px-4 space-y-4">
        <Skeleton variant="text" className="w-1/2" />
        <Skeleton variant="text" className="w-1/3" />
        <Skeleton lines={3} />
        <div className="grid gap-6 md:grid-cols-3">
          <Skeleton variant="card" className="p-6 h-40" />
          <Skeleton variant="card" className="p-6 h-40" />
          <Skeleton variant="card" className="p-6 h-40" />
        </div>
      </div>
    </div>
  );
}

export function GallerySkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <Skeleton key={i} variant="rectangular" className="aspect-square" />
      ))}
    </div>
  );
}

export function AdminTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      <div className="grid gap-4 px-4 py-3 text-body-sm font-medium text-neutral-500">
        <Skeleton variant="text" className="w-24" />
        <Skeleton variant="text" className="w-32" />
        <Skeleton variant="text" className="w-24" />
        <Skeleton variant="text" className="w-20" />
        <Skeleton variant="text" className="w-24" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="grid gap-4 px-4 py-3 border-t border-neutral-100">
          <Skeleton variant="text" className="w-32 h-5" />
          <Skeleton variant="text" className="w-40 h-5" />
          <Skeleton variant="text" className="w-24 h-5" />
          <Skeleton variant="text" className="w-20 h-5" />
          <Skeleton variant="text" className="w-24 h-5" />
        </div>
      ))}
    </div>
  );
}
