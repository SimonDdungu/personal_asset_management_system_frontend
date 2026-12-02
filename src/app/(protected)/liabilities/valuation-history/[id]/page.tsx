"use client"

import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import LiabilityValuationHistoryDetailView from "@/src/views/liabilities/LiabilityValuationHistoryDetailView";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const LiabilityValuationHistoryDetails = () => {
  const { id } = useParams<{ id: string }>();
  return <LiabilityValuationHistoryDetailView id={id} />;
};

const page = () => (
  <Suspense fallback={<div className="relative min-h-screen w-full"><FullScreenLoadingSpinner /></div>}>
    <LiabilityValuationHistoryDetails />
  </Suspense>
);

export default page;
