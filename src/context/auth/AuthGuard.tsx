"use client";

import axios from "axios";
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
  const { user, isLoading, isFetchingSession, sessionError, retrySession } = useAuth();
  const router = useRouter();
  const isCheckingSession = isLoading || isFetchingSession;
  const isUnauthorized = axios.isAxiosError(sessionError) && [401, 403].includes(sessionError.response?.status ?? 0);
  const shouldRedirect = guestOnly ? !!user : !isCheckingSession && !user && (!sessionError || isUnauthorized);

  useEffect(() => {
    if (shouldRedirect) {
      router.replace(guestOnly ? "/dashboard" : "/signup");
    }
  }, [guestOnly, router, shouldRedirect]);

  if (shouldRedirect || (!guestOnly && isCheckingSession)) {
    return (
      <div
        className="relative min-h-screen w-full bg-gray-100"
        role="status"
        aria-live="polite"
      >
        <FullScreenLoadingSpinner
          bg_color="bg-gray-100"
          label={isCheckingSession ? "Checking your session..." : "Redirecting..."}
          label_color="text-gray-600"
        />
      </div>
    );
  }

  if (!guestOnly && sessionError && !isUnauthorized) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-100 p-6 text-center">
        <p role="alert" className="text-gray-700">Unable to verify your session. Check your connection and try again.</p>
        <button type="button" onClick={retrySession} className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
          Retry
        </button>
      </div>
    );
  }

  if (guestOnly) return <>{children}</>;

  return <>{children}</>;
}