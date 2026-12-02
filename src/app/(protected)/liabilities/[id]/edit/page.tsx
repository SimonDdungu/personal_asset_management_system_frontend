"use client"

import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import LiabilityEditView from "@/src/views/liabilities/LiabilityEditView";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const LiabilityEditDetails = () => {
  const { id } = useParams<{ id: string }>();
  return <LiabilityEditView id={id} />;
};

const page = () => (
  <Suspense fallback={<div className="relative min-h-screen w-full"><FullScreenLoadingSpinner /></div>}>
    <LiabilityEditDetails />
  </Suspense>
);

export default page;
