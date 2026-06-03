import type * as React from 'react'
import { cn } from '@/features/common/toolkits'

interface ProgressProps extends React.ComponentProps<'div'> {
  value?: number
  max?: number
  indicatorClassName?: string
}

function Progress({
  className,
  value = 0,
  max = 100,
  indicatorClassName,
  ...props
}: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div
      data-slot="progress"
      className={cn(
        'relative h-4 w-full overflow-hidden rounded-base border-2 border-border bg-secondary-background',
        className,
      )}
      {...props}
    >
      <div
        data-slot="progress-indicator"
        className={cn(
          'h-full rounded-base bg-main transition-all duration-500 ease-out',
          indicatorClassName,
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

export { Progress }
