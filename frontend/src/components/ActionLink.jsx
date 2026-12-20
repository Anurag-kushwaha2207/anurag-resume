import { isLinkAvailable } from '../data/links';
import { trackEvent } from '../utils/analytics';

/**
 * Renders an external/internal link when available, or a disabled button with
 * a crisp "Link coming soon" tooltip whenever the URL is "REPLACE_ME".
 */
export function ActionLink({
  href,
  children,
  className = '',
  disabledClassName = '',
  ariaLabel,
  title,
  onClick,
  ...rest
}) {
  const available = isLinkAvailable(href);

  if (available) {
    const isExternal = href.startsWith('http://') || href.startsWith('https://');
    const opensNewTab = isExternal || href.startsWith('/certificates/');
    const handleClick = (e) => {
      trackEvent('outbound_click', {
        label: ariaLabel || href,
        url: href,
      });
      if (onClick) onClick(e);
    };
    return (
      <a
        href={href}
        target={opensNewTab ? '_blank' : undefined}
        rel={opensNewTab ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        title={title}
        onClick={handleClick}
        className={className}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={ariaLabel ? `${ariaLabel} (Link coming soon)` : 'Link coming soon'}
        className={`cursor-not-allowed opacity-60 ${className} ${disabledClassName}`}
      >
        {children}
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0B0F1A] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg ring-1 ring-white/10 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-white dark:text-[#0B0F1A]"
      >
        Link coming soon
        <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#0B0F1A] dark:border-t-white" />
      </span>
    </span>
  );
}
