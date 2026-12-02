"use client"

import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import NotificationDetailView from "@/src/views/notifications/NotificationDetailView";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const NotificationDetails = () => {
  const { id } = useParams<{ id: string }>();
  return <NotificationDetailView id={id} />;
};

const page = () => (
  <Suspense fallback={<div className="relative min-h-screen w-full"><FullScreenLoadingSpinner /></div>}>
    <NotificationDetails />
  </Suspense>
);

export default page;
