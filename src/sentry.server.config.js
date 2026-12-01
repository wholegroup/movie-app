import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DSN,

  // Send 10% (0.1) of all transactions to analyze server performance
  tracesSampleRate: 0.1
})
