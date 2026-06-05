/**
 * Error reporting utility
 * This is a no-op placeholder for future custom error tracking integration
 * (e.g., Sentry, LogRocket, custom analytics)
 */

export function reportError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  // Log to console in development
  if (process.env.NODE_ENV === "development") {
    console.error("[Error Boundary]", error, context);
  }

  // TODO: Integrate with your error tracking service here
  // Example: Sentry.captureException(error, { extra: context });
}
