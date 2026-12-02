"use client"

import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import NotificationEditView from "@/src/views/notifications/NotificationEditView";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const NotificationEditDetails = () => {
  const { id } = useParams<{ id: string }>();
  return <NotificationEditView id={id} />;
};

const page = () => (
  <Suspense fallback={<div className="relative min-h-screen w-full"><FullScreenLoadingSpinner /></div>}>
    <NotificationEditDetails />
  </Suspense>
);

export default page;
