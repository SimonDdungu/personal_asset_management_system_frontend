"use client"

import { BlueButton, NumberInput, TextInput, WhiteButton } from "@/src/components/ui";
import { useCreateLiabilityPayment } from "@/src/hooks/liabilities/useLiabilities";
import { CreateLiabilityPaymentRequest } from "@/src/interfaces/liability/liabilityTypes";
import RecordFormError from "@/src/views/shared/RecordFormError";
import { CreateLiabilityPaymentFormData, createLiabilityPaymentSchema } from "@/src/validation/liability/liabilityPayment_Validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { UseFormRegister, useForm } from "react-hook-form";
import DateInput from "@/src/components/ui/input/DateInput";

const LiabilityPaymentFormSection = ({ liabilityId, currency }: { liabilityId: string; currency: string }) => {
  const [formOpen, setFormOpen] = useState(false);
  const createPayment = useCreateLiabilityPayment();
  const methods = useForm<CreateLiabilityPaymentFormData>({
    resolver: zodResolver(createLiabilityPaymentSchema),
    defaultValues: { liabilityId },
  });
  const registerNumeric: UseFormRegister<CreateLiabilityPaymentFormData> = (name, options) =>
    methods.register(name, {
      ...options,
      setValueAs: (value) => value === "" ? undefined : Number(value),
    });

  const onSubmit = methods.handleSubmit(async (values) => {
    try {
      const request: CreateLiabilityPaymentRequest = {
        ...createLiabilityPaymentSchema.parse(values),
        reference: values.reference?.trim() || undefined,
      };
      await createPayment.mutateAsync(request);
      methods.reset({ liabilityId });
      setFormOpen(false);
    } catch (error) {
      console.error("Failed to create liability payment:", error);
    }
  });

  const closeForm = () => {
    methods.reset({ liabilityId });
    createPayment.reset();
    setFormOpen(false);
  };

  return (
    <section className="mt-8 border-t pt-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium">Payments</h2>
          <p className="text-sm text-gray-600">Record a payment against this liability.</p>
        </div>
        <BlueButton
          label={formOpen ? "Close form" : "Add payment"}
          button
          disabled={createPayment.isPending}
          onClick={() => {
            if (formOpen) {
              closeForm();
            } else {
              createPayment.reset();
              setFormOpen(true);
            }
          }}
        />
      </div>

      {formOpen && (
        <form onSubmit={onSubmit} className="rounded-lg border bg-gray-50 p-5">
          <input type="hidden" {...methods.register("liabilityId")} />
          <div className="grid gap-x-5 md:grid-cols-3">
            <NumberInput
              label={`Amount paid (${currency})`}
              name="amountPaid"
              placeholder="Enter amount paid"
              register={registerNumeric}
              error={methods.formState.errors}
              required
            />
            <DateInput
              label="Payment date"
              name="paymentDate"
              placeholder="YYYY-MM-DD"
              register={methods.register}
              onChange={(value) => methods.setValue("paymentDate", value, { shouldDirty: true, shouldValidate: true })}
              error={methods.formState.errors}
              required
            />
            <TextInput
              label="Reference"
              name="reference"
              placeholder="Enter payment reference (optional)"
              register={methods.register}
              onChange={(value) => methods.setValue("reference", value, { shouldDirty: true, shouldValidate: true })}
              error={methods.formState.errors}
            />
          </div>
          {createPayment.isError && (
            <RecordFormError message="Could not add this payment. Please try again." />
          )}
          <div className="mt-4 flex justify-end gap-3">
            <WhiteButton
              label="Cancel"
              button
              disabled={createPayment.isPending}
              onClick={closeForm}
            />
            <BlueButton
              label={createPayment.isPending ? "Saving..." : "Save payment"}
              disabled={createPayment.isPending}
            />
          </div>
        </form>
      )}
    </section>
  );
};

export default LiabilityPaymentFormSection;
