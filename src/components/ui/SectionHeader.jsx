import React, { memo } from 'react';

/**
 * Shared editorial section header with eyebrow label, serif heading,
 * optional bottom divider, and optional right-aligned metadata slot.
 */
function SectionHeader({
  eyebrow,
  title,
  rightSlot = null,
  bordered = true,
  compact = false,
  className = '',
}) {
  const containerClasses = [
    bordered ? 'pb-4 border-b border-paper-border dark:border-carbon-border' : '',
    rightSlot ? 'flex flex-col sm:flex-row sm:items-end justify-between gap-2' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const headingClasses = compact
    ? 'font-serif text-2xl md:text-3xl font-normal text-neutral-900 dark:text-neutral-50 mt-1'
    : 'font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1';

  return (
    <div className={containerClasses || undefined}>
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
          {eyebrow}
        </span>
        <h2 className={headingClasses}>{title}</h2>
      </div>
      {rightSlot}
    </div>
  );
}

export default memo(SectionHeader);
