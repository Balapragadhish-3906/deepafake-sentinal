"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { ShieldCheck } from "lucide-react";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user && pathname !== "/login" && pathname !== "/") {
      // Encode current URL to return after login
      const returnUrl = encodeURIComponent(pathname);
      router.push(`/login?returnUrl=${returnUrl}`);
    }
  }, [user, loading, router, pathname]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <ShieldCheck className="h-12 w-12 text-primary animate-pulse" />
          <p className="text-muted-foreground animate-pulse">Initializing Security Protocol...</p>
        </div>
      </div>
    );
  }

  // If we are on login or landing, allow it
  if (pathname === "/login" || pathname === "/") {
    return <>{children}</>;
  }

  // If not logged in and not on public pages, show nothing while redirecting
  if (!user) {
    return null;
  }

  return <>{children}</>;
}