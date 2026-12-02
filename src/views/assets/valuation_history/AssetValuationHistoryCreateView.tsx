"use client"

import { BlueButton, WhiteButton } from "@/src/components/ui";
import { useCreateAssetValuationHistory } from "@/src/hooks/assets/useAssetValuationHistory";
import AssetValuationHistoryFields from "@/src/views/assets/valuation_history/components/AssetValuationHistoryFields";
import RecordFormError from "@/src/views/shared/RecordFormError";
import {
  CreateAssetValuationHistoryFormData,
  createAssetValuationHistorySchema,
} from "@/src/validation/asset_properties/assetValuationHistory_Validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

const AssetValuationHistoryCreateView = () => {
  const router = useRouter();
  const createHistory = useCreateAssetValuationHistory();
  const methods = useForm<CreateAssetValuationHistoryFormData>({
    resolver: zodResolver(createAssetValuationHistorySchema),
  });
  const onSubmit = methods.handleSubmit(async (values) => {
    try {
      const created = await createHistory.mutateAsync(createAssetValuationHistorySchema.parse(values));
      router.push(`/assets/valuation-history/${created.id}`);
    } catch (error) {
      console.error("Failed to record asset valuation:", error);
    }
  });

  return (
    <section className="px-10 py-10">
      <FormProvider {...methods}>
        <form onSubmit={onSubmit} className="rounded-lg border bg-white p-8">
          <div className="mb-6 flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-xl">Record Asset Valuation</h1>
              <p className="text-sm text-gray-600">Valuation records are append-only and cannot be edited.</p>
            </div>
            <div className="flex gap-3">
              <WhiteButton link="/assets/valuation-history" label="Cancel" disabled={createHistory.isPending} />
              <BlueButton label={createHistory.isPending ? "Saving..." : "Record valuation"} disabled={createHistory.isPending} />
            </div>
          </div>
          <AssetValuationHistoryFields />
          {createHistory.isError && <RecordFormError message="Could not record this valuation. Please try again." />}
        </form>
      </FormProvider>
    </section>
  );
};

export default AssetValuationHistoryCreateView;
