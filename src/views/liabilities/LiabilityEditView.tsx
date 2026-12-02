"use client"

import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import { BlueButton, WhiteButton } from "@/src/components/ui";
import { useGetLiability, useUpdateLiability } from "@/src/hooks/liabilities/useLiabilities";
import LiabilityEditFields from "@/src/views/liabilities/components/LiabilityEditFields";
import RecordFormError from "@/src/views/shared/RecordFormError";
import { UpdateLiabilityFormData, updateLiabilitySchema } from "@/src/validation/liability/liability_Validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

const LiabilityEditView = ({ id }: { id: string }) => {
  const router = useRouter();
  const { data, isLoading, isError } = useGetLiability(id);
  const updateLiability = useUpdateLiability();
  const viewPath = `/liabilities/${id}`;
  const methods = useForm<UpdateLiabilityFormData>({
    resolver: zodResolver(updateLiabilitySchema),
    values: data ? {
      name: data.name,
      creditor: data.creditor,
      category: data.category,
      currency: data.currency,
      originalAmount: data.originalAmount,
      outstandingAmount: data.outstandingAmount,
      secured: data.secured,
      interestRate: data.interestRate,
      startDate: data.startDate,
      maturityDate: data.maturityDate,
      description: data.description,
    } : undefined,
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    try {
      await updateLiability.mutateAsync({ id, data: updateLiabilitySchema.parse(values) });
      router.push(viewPath);
    } catch (error) {
      console.error("Failed to update liability:", error);
    }
  });

  if (isLoading) {
    return <div className="relative h-96"><FullScreenLoadingSpinner /></div>;
  }

  return (
    <section className="px-10 py-10">
      <FormProvider {...methods}>
        <form onSubmit={onSubmit} className="rounded-lg border bg-white p-8">
          <div className="mb-6 flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-xl">Edit Liability</h1>
              <p className="text-sm text-gray-600">Update the liability details.</p>
            </div>
            <div className="flex gap-3">
              <WhiteButton link={viewPath} label="Cancel" disabled={updateLiability.isPending} />
              <BlueButton label={updateLiability.isPending ? "Saving..." : "Save"} disabled={!data || updateLiability.isPending} />
            </div>
          </div>
          {isError ? <RecordFormError message="Could not load this liability." /> : <LiabilityEditFields />}
          {updateLiability.isError && <RecordFormError message="Could not update this liability. Please try again." />}
        </form>
      </FormProvider>
    </section>
  );
};

export default LiabilityEditView;
