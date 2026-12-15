"use client"

import { useEffect } from "react"

type GlobalErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

// Last-resort error page if the root layout itself fails.
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Global application error:", error)
  }, [error])

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, sans-serif",
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
        }}
      >
        <main style={{ maxWidth: "28rem", textAlign: "center" }}>
          <p style={{ color: "#2563EB", fontWeight: 700, letterSpacing: "0.1em" }}>
            500 — SERVER ERROR
          </p>
          <h1>Something went wrong</h1>
          <p>Equipora hit an unexpected error. Please try again.</p>
          <button
            type="button"
            onClick={reset}
            style={{
              background: "#2563EB",
              color: "#fff",
              border: 0,
              borderRadius: "0.75rem",
              padding: "0.65rem 1.25rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  )
}
