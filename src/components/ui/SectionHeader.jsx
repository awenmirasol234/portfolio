import { memo } from 'react';

function SectionHeader({
  eyebrow,
  title,
  bordered = true,
  compact = false,
  className = '',
}) {
  const containerClasses = [
    bordered && 'pb-4 border-b border-paper-border dark:border-carbon-border',
    className,
  ].filter(Boolean).join(' ');

  const headingClasses = [
    'font-serif font-normal text-neutral-900 dark:text-neutral-50 mt-1',
    compact ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl',
  ].join(' ');

  return (
    <div className={containerClasses || undefined}>
      <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
        {eyebrow}
      </span>
      <h2 className={headingClasses}>{title}</h2>
    </div>
  );
}

export default memo(SectionHeader);
