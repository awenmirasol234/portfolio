import React, { createContext, useContext, useMemo, forwardRef, memo } from 'react';

const TimelineContext = createContext({
  defaultValue: 1,
  orientation: 'vertical',
});

export const Timeline = memo(
  forwardRef(
    ({ defaultValue = 1, orientation = 'vertical', className = '', children, ...props }, ref) => {
      const contextValue = useMemo(
        () => ({ defaultValue, orientation }),
        [defaultValue, orientation]
      );

      return (
        <TimelineContext.Provider value={contextValue}>
          <div
            ref={ref}
            data-slot="timeline"
            data-orientation={orientation}
            className={`group/timeline flex data-[orientation=vertical]:flex-col data-[orientation=horizontal]:flex-row w-full ${className}`}
            {...props}
          >
            {children}
          </div>
        </TimelineContext.Provider>
      );
    }
  )
);
Timeline.displayName = 'Timeline';

export const TimelineItem = memo(
  forwardRef(({ step, className = '', children, ...props }, ref) => {
    const { defaultValue } = useContext(TimelineContext);
    const isCompleted = step !== undefined ? step <= defaultValue : false;

    return (
      <div
        ref={ref}
        data-slot="timeline-item"
        data-step={step}
        data-completed={isCompleted ? '' : undefined}
        className={`group/timeline-item relative flex flex-1 flex-col gap-1 pb-10 last:pb-0 ms-6 sm:ms-36 ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  })
);
TimelineItem.displayName = 'TimelineItem';

export const TimelineHeader = memo(
  forwardRef(({ className = '', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="timeline-header"
        className={`relative flex flex-col items-start gap-1 ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  })
);
TimelineHeader.displayName = 'TimelineHeader';

export const TimelineSeparator = memo(
  forwardRef(({ className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-slot="timeline-separator"
        className={`absolute -left-6 top-3 sm:top-2.5 bottom-0 w-px bg-paper-border dark:bg-carbon-border group-last/timeline-item:hidden sm:group-data-[orientation=vertical]/timeline:-left-8 group-data-[completed]/timeline-item:bg-neutral-900/40 dark:group-data-[completed]/timeline-item:bg-neutral-100/40 ${className}`}
        {...props}
      />
    );
  })
);
TimelineSeparator.displayName = 'TimelineSeparator';

export const TimelineIndicator = memo(
  forwardRef(({ className = '', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-slot="timeline-indicator"
        className={`absolute -left-6 top-1.5 sm:top-1 -translate-x-1/2 flex items-center justify-center w-3 h-3 rounded-full border-2 border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card sm:group-data-[orientation=vertical]/timeline:-left-8 group-data-[completed]/timeline-item:border-neutral-900 group-data-[completed]/timeline-item:bg-neutral-900 dark:group-data-[completed]/timeline-item:border-neutral-100 dark:group-data-[completed]/timeline-item:bg-neutral-100 ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  })
);
TimelineIndicator.displayName = 'TimelineIndicator';

export const TimelineDate = memo(
  forwardRef(({ className = '', children, ...props }, ref) => {
    return (
      <time
        ref={ref}
        data-slot="timeline-date"
        className={`text-xs font-mono text-neutral-500 dark:text-neutral-400 block tracking-tight ${className}`}
        {...props}
      >
        {children}
      </time>
    );
  })
);
TimelineDate.displayName = 'TimelineDate';

export const TimelineTitle = memo(
  forwardRef(({ className = '', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="timeline-title"
        className={`font-serif text-lg sm:text-xl font-normal text-neutral-900 dark:text-neutral-100 ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  })
);
TimelineTitle.displayName = 'TimelineTitle';

export const TimelineContent = memo(
  forwardRef(({ className = '', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="timeline-content"
        className={`text-sm text-neutral-600 dark:text-neutral-400 mt-2 space-y-3 ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  })
);
TimelineContent.displayName = 'TimelineContent';
