import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Link } from '../../lib/router';
import { PUBLISHER } from '../../lib/brand';

interface ReviewBylineProps {
  /** ISO date (YYYY-MM-DD) of the last real content change to the page. */
  updatedAt?: string;
  className?: string;
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * "14 November 2026" from "2026-11-14". Written by hand rather than through
 * `toLocaleDateString`, because the server prerender and the browser can
 * disagree about locale and timezone, and the review date must read the same
 * in both.
 */
export function formatReviewDate(iso?: string): string | null {
  if (!iso) return null;
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const [, year, month, day] = match;
  const monthName = MONTHS[Number(month) - 1];
  if (!monthName) return null;
  return `${Number(day)} ${monthName} ${year}`;
}

/**
 * The review byline under every calculator and guide.
 *
 * The published pages had no visible date and no named publisher, which is
 * exactly what a reviewer checking a money or health page looks for. The
 * byline names the studio that publishes the site - no invented reviewer, no
 * invented credentials - gives the real date of the last content change, and
 * links to the methodology page.
 */
export const ReviewByline: React.FC<ReviewBylineProps> = ({ updatedAt, className }) => {
  const date = formatReviewDate(updatedAt);
  return (
    <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-zinc-500 dark:text-zinc-400 ${className ?? ''}`}>
      <ShieldCheck className="w-3.5 h-3.5 text-primary dark:text-primary-tint" aria-hidden="true" />
      <span>
        Published and checked by{' '}
        <a
          href={PUBLISHER.url}
          rel="noopener"
          className="text-zinc-700 dark:text-zinc-200 hover:underline"
        >
          {PUBLISHER.name}
        </a>
      </span>
      {date && (
        <>
          <span aria-hidden="true">·</span>
          <span>Last reviewed: {date}</span>
        </>
      )}
      <span aria-hidden="true">·</span>
      <span>
        <Link to="/about" className="text-primary dark:text-primary-tint hover:underline">
          How we check these numbers
        </Link>
      </span>
    </div>
  );
};
