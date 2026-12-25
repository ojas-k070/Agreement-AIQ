import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Parse a timestamp from the API as an absolute point in time.
 * The backend stores UTC but serializes it without a timezone suffix
 * (e.g. "2026-12-25T08:00:00"), which browsers would read as local time.
 * Treat suffix-less values as UTC.
 */
export function parseTimestamp(timestamp: string | number | Date): Date {
  if (timestamp instanceof Date || typeof timestamp === "number") {
    return new Date(timestamp)
  }
  const hasTimezone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(timestamp)
  return new Date(hasTimezone ? timestamp : `${timestamp}Z`)
}
