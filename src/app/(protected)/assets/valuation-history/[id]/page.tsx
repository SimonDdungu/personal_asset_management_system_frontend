"use client"

import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import AssetValuationHistoryDetailView from "@/src/views/assets/valuation_history/AssetValuationHistoryDetailView";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const AssetValuationHistoryDetails = () => {
  const { id } = useParams<{ id: string }>();
  return <AssetValuationHistoryDetailView id={id} />;
};

const page = () => (
  <Suspense fallback={<div className="relative min-h-screen w-full"><FullScreenLoadingSpinner /></div>}>
    <AssetValuationHistoryDetails />
  </Suspense>
);

export default page;
