"use client"

import { useFormContext } from "react-hook-form";
import {
  CreateLiabilityFormData,
  UpdateLiabilityFormData,
} from "@/src/validation/liability/liability_Validation";

type LiabilityFormValues = CreateLiabilityFormData | UpdateLiabilityFormData;

const LiabilityEditFields = ({ isCreate = false }: { isCreate?: boolean }) => {
  const { register, formState: { errors } } = useFormContext<LiabilityFormValues>();

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <label className="text-sm">
        Creditor{isCreate && <span className="text-red-600"> *</span>}
        <input
          {...register("creditor")}
          required={isCreate}
          maxLength={255}
          className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2"
        />
        {errors.creditor?.message && <span className="text-xs text-red-600">{errors.creditor.message}</span>}
      </label>
      <label className="text-sm">
        Category{isCreate && <span className="text-red-600"> *</span>}
        <input
          {...register("category")}
          required={isCreate}
          className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2"
        />
        {errors.category?.message && <span className="text-xs text-red-600">{errors.category.message}</span>}
      </label>
      <label className="text-sm">
        Currency{isCreate && <span className="text-red-600"> *</span>}
        <input
          {...register("currency")}
          required={isCreate}
          maxLength={3}
          placeholder="e.g. USD"
          className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2"
        />
        {errors.currency?.message && <span className="text-xs text-red-600">{errors.currency.message}</span>}
      </label>
      <label className="text-sm">
        Original amount{isCreate && <span className="text-red-600"> *</span>}
        <input
          {...register("originalAmount", { setValueAs: (value: string) => value === "" ? undefined : Number(value) })}
          type="number"
          min="0"
          step="0.01"
          required={isCreate}
          className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2"
        />
        {errors.originalAmount?.message && <span className="text-xs text-red-600">{errors.originalAmount.message}</span>}
      </label>
      <label className="text-sm">
        Outstanding amount{isCreate && <span className="text-red-600"> *</span>}
        <input
          {...register("outstandingAmount", { setValueAs: (value: string) => value === "" ? undefined : Number(value) })}
          type="number"
          min="0"
          step="0.01"
          required={isCreate}
          className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2"
        />
        {errors.outstandingAmount?.message && <span className="text-xs text-red-600">{errors.outstandingAmount.message}</span>}
      </label>
      <label className="text-sm">
        Interest rate (%)
        <input
          {...register("interestRate", { setValueAs: (value: string) => value === "" ? undefined : Number(value) })}
          type="number"
          min="0"
          step="0.01"
          className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2"
        />
        {errors.interestRate?.message && <span className="text-xs text-red-600">{errors.interestRate.message}</span>}
      </label>
      <label className="text-sm">
        Start date
        <input
          {...register("startDate")}
          type="date"
          className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2"
        />
        {errors.startDate?.message && <span className="text-xs text-red-600">{errors.startDate.message}</span>}
      </label>
      <label className="text-sm">
        Maturity date
        <input
          {...register("maturityDate")}
          type="date"
          className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2"
        />
        {errors.maturityDate?.message && <span className="text-xs text-red-600">{errors.maturityDate.message}</span>}
      </label>
      <label className="flex items-center gap-2 text-sm md:col-span-2">
        <input {...register("secured")} type="checkbox" />
        Secured liability{isCreate && <span className="text-red-600"> *</span>}
        {errors.secured?.message && <span className="text-xs text-red-600">{errors.secured.message}</span>}
      </label>
      <label className="text-sm md:col-span-2">
        Description
        <textarea
          {...register("description")}
          rows={4}
          className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2"
        />
        {errors.description?.message && <span className="text-xs text-red-600">{errors.description.message}</span>}
      </label>
    </div>
  );
};

export default LiabilityEditFields;
