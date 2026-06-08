"use client";

import { AuthProvider } from "@/contexts/AuthContext";
import { Toaster } from "react-hot-toast";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AnimatedBackground />
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1a1a25",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "12px",
          },
          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />
    </AuthProvider>
  );
}
