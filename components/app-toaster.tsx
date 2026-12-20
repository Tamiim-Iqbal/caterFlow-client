"use client"

import { Toaster } from "react-hot-toast"

// Toasts follow the CaterFlow theme (light + dark) through CSS variables
export function AppToaster() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        style: {
          background: "var(--card)",
          color: "var(--card-foreground)",
          border: "1px solid var(--border)",
          borderRadius: "0.75rem",
          boxShadow: "var(--shadow-pop)",
          fontSize: "0.875rem",
          fontWeight: 500,
        },
        success: { iconTheme: { primary: "#16a34a", secondary: "#ffffff" } },
        error: { iconTheme: { primary: "#dc2626", secondary: "#ffffff" } },
      }}
    />
  )
}