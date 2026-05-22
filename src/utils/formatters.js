/**
 * Format a date string into a human-readable relative or absolute format.
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  if (diffDay === 1) return 'Yesterday';
  if (diffDay < 7) return `${diffDay}d ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
};

/**
 * Truncate text to a given character limit.
 */
export const truncate = (text, limit = 120) => {
  if (!text) return '';
  if (text.length <= limit) return text;
  return text.substring(0, limit).trimEnd() + '…';
};

/**
 * Get initials from a name string.
 */
export const getInitials = (name = '') => {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

/**
 * Capitalize the first letter of a string.
 */
export const capitalize = (str = '') =>
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

/**
 * Count words in a string.
 */
export const wordCount = (text = '') => {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
};

/**
 * Estimate reading time in minutes.
 */
export const readingTime = (text = '') => {
  const words = wordCount(text);
  const minutes = Math.ceil(words / 200);
  return minutes < 1 ? '< 1 min read' : `${minutes} min read`;
};
