"use client"

import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import LiabilityPaymentDetailView from "@/src/views/liabilities/LiabilityPaymentDetailView";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const LiabilityPaymentDetails = () => {
  const { id } = useParams<{ id: string }>();
  return <LiabilityPaymentDetailView id={id} />;
};

const page = () => (
  <Suspense fallback={<div className="relative min-h-screen w-full"><FullScreenLoadingSpinner /></div>}>
    <LiabilityPaymentDetails />
  </Suspense>
);

export default page;
