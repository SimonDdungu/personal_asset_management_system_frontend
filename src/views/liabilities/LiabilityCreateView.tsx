"use client"

import { BlueButton, WhiteButton } from "@/src/components/ui";
import { useCreateLiability } from "@/src/hooks/liabilities/useLiabilities";
import LiabilityEditFields from "@/src/views/liabilities/components/LiabilityEditFields";
import RecordFormError from "@/src/views/shared/RecordFormError";
import { CreateLiabilityFormData, createLiabilitySchema } from "@/src/validation/liability/liability_Validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

const LiabilityCreateView = () => {
  const router = useRouter();
  const createLiability = useCreateLiability();
  const methods = useForm<CreateLiabilityFormData>({
    resolver: zodResolver(createLiabilitySchema),
    defaultValues: { currency: "USD", secured: false },
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    try {
      const created = await createLiability.mutateAsync(createLiabilitySchema.parse(values));
      router.push(`/liabilities/${created.id}`);
    } catch (error) {
      console.error("Failed to create liability:", error);
    }
  });

  return (
    <section className="px-10 py-10">
      <FormProvider {...methods}>
        <form onSubmit={onSubmit} className="rounded-lg border bg-white p-8">
          <div className="mb-6 flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-xl">Add Liability</h1>
              <p className="text-sm text-gray-600">Enter the liability details.</p>
            </div>
            <div className="flex gap-3">
              <WhiteButton link="/liabilities" label="Cancel" disabled={createLiability.isPending} />
              <BlueButton label={createLiability.isPending ? "Saving..." : "Save"} disabled={createLiability.isPending} />
            </div>
          </div>
          <LiabilityEditFields isCreate />
          {createLiability.isError && <RecordFormError message="Could not create this liability. Please try again." />}
        </form>
      </FormProvider>
    </section>
  );
};

export default LiabilityCreateView;
