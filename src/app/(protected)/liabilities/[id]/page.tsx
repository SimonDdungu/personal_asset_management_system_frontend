"use client"

import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import LiabilityDetailView from "@/src/views/liabilities/LiabilityDetailView";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const LiabilityDetails = () => {
  const { id } = useParams<{ id: string }>();
  return <LiabilityDetailView id={id} />;
};

const page = () => (
  <Suspense fallback={<div className="relative min-h-screen w-full"><FullScreenLoadingSpinner /></div>}>
    <LiabilityDetails />
  </Suspense>
);

export default page;
