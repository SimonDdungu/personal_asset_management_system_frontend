"use client"

import { CreateAssetValuationHistoryFormData } from "@/src/validation/asset_properties/assetValuationHistory_Validation";
import { useFormContext } from "react-hook-form";

const AssetValuationHistoryEditFields = () => {
  const { register, formState: { errors } } = useFormContext<CreateAssetValuationHistoryFormData>();

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <label className="text-sm">
        Asset ID<span className="text-red-600"> *</span>
        <input {...register("assetId")} required className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2" />
        {errors.assetId?.message && <span className="text-xs text-red-600">{errors.assetId.message}</span>}
      </label>
      <label className="text-sm">
        Valuation<span className="text-red-600"> *</span>
        <input
          {...register("value", { valueAsNumber: true })}
          type="number"
          min="0"
          step="0.01"
          required
          className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2"
        />
        {errors.value?.message && <span className="text-xs text-red-600">{errors.value.message}</span>}
      </label>
    </div>
  );
};

export default AssetValuationHistoryEditFields;
