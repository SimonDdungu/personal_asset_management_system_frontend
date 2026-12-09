"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import { useAuth } from "./AuthContext";


export default function AuthGuard({
  children,
  guestOnly = false,
}: {
  children: React.ReactNode;
  guestOnly?: boolean;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const shouldRedirect = guestOnly ? !!user : !user;

  useEffect(() => {
    if (!isLoading && shouldRedirect) {
      router.replace(guestOnly ? "/dashboard" : "/signup");
    }
  }, [guestOnly, isLoading, router, shouldRedirect]);

  if (isLoading || shouldRedirect) {
    return (
      <div
        className="relative min-h-screen w-full bg-gray-100"
        role="status"
        aria-live="polite"
      >
        <FullScreenLoadingSpinner
          bg_color="bg-gray-100"
          label={isLoading ? "Checking your session..." : "Redirecting..."}
          label_color="text-gray-600"
        />
      </div>
    );
  }

  return <>{children}</>;
}