"use client"

import { UseFormRegister, useFormContext } from "react-hook-form";
import {
  CreateLiabilityFormData,
  UpdateLiabilityFormData,
} from "@/src/validation/liability/liability_Validation";
import { NumberInput, SelectInput, TextInput } from "@/src/components/ui";
import MultiTextInput from "@/src/components/ui/input/MultiTextInput";
import { liabilityCategories } from "@/src/constants/liability_options/liability_category";
import { currencyOptions } from "@/src/constants/currency/currency";
import DateInput from "@/src/components/ui/input/DateInput";

type LiabilityFormValues = CreateLiabilityFormData | UpdateLiabilityFormData;

const LiabilityEditFields = ({ isCreate = false }: { isCreate?: boolean }) => {
  const { register, control, formState: { errors } } = useFormContext<LiabilityFormValues>();
  const registerNumeric: UseFormRegister<LiabilityFormValues> = (name, options) =>
    register(name, {
      ...options,
      setValueAs: (value) => value === "" ? undefined : Number(value),
    });

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <TextInput
        label="Name"
        name="name"
        placeholder="Enter liability name"
        register={register}
        error={errors}
        required={isCreate}
      />
      <TextInput
        label="Creditor"
        name="creditor"
        placeholder="Enter creditor"
        register={register}
        error={errors}
        required={isCreate}
      />
      <SelectInput
        label="Category"
        name="category"
        placeholder="Select liability category"
        options={liabilityCategories}
        control={control}
        register={register}
        error={errors}
        required={isCreate}
      />
      <SelectInput
        label="Currency"
        name="currency"
        placeholder="Select currency"
        options={currencyOptions}
        control={control}
        register={register}
        error={errors}
        required={isCreate}
      />
      <NumberInput
        label="Original amount"
        name="originalAmount"
        placeholder="Enter original amount"
        register={registerNumeric}
        error={errors}
        required={isCreate}
      />
      <NumberInput
        label="Outstanding amount"
        name="outstandingAmount"
        placeholder="Enter outstanding amount"
        register={registerNumeric}
        error={errors}
        required={isCreate}
      />
      <NumberInput
        label="Interest rate (%)"
        name="interestRate"
        placeholder="Enter interest rate"
        register={registerNumeric}
        error={errors}
      />
      <DateInput
        label="Start date"
        name="startDate"
        placeholder="YYYY-MM-DD"
        register={register}
        error={errors}
      />
      <DateInput
        label="Maturity date"
        name="maturityDate"
        placeholder="YYYY-MM-DD"
        register={register}
        error={errors}
      />
      <label className="flex items-center gap-2 text-sm md:col-span-2">
        <input {...register("secured")} type="checkbox" />
        Secured liability{isCreate && <span className="text-red-600"> *</span>}
        {errors.secured?.message && <span className="text-xs text-red-600">{errors.secured.message}</span>}
      </label>
      <div className="md:col-span-2">
        <MultiTextInput
          label="Description"
          name="description"
          placeholder="Enter liability details"
          register={register}
          error={errors}
        />
      </div>
    </div>
  );
};

export default LiabilityEditFields;
