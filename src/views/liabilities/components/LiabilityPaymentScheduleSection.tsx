"use client"

import { BlueButton, NumberInput, SelectInput, TextInput, WhiteButton } from "@/src/components/ui";
import AssetResultsLoadingSpinner from "@/src/components/ui/loading_state/AssetResultsLoadingSpinner";
import { scheduleFrequencyOptions } from "@/src/constants/liability_options/scehducle-frequency";
import { useCreateLiabilityPaymentSchedule, useGetLiabilityPaymentSchedules } from "@/src/hooks/liabilities/useLiabilities";
import { LiabilityPaymentScheduleSearchResponse } from "@/src/interfaces/liability/liabilityTypes";
import { formatFinancialNumber } from "@/src/views/asset_properties/financial_assets/utils/formatFinancialNumber";
import { CreateLiabilityPaymentScheduleFormData, createLiabilityPaymentScheduleSchema } from "@/src/validation/liability/liabilityPaymentSchedule_Validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { flexRender } from "@tanstack/react-table";
import { getCoreRowModel, LegacyColumnDef, useLegacyTable } from "@tanstack/react-table/legacy";
import { useState } from "react";
import { UseFormRegister, useForm } from "react-hook-form";
import DateInput from "@/src/components/ui/input/DateInput";

const formatScheduleFrequency = (frequency: string) =>
  scheduleFrequencyOptions.find((option) => option.value === frequency)?.label ??
  frequency
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const createColumns = (currency: string): LegacyColumnDef<LiabilityPaymentScheduleSearchResponse>[] => [
  {
    accessorKey: "instalmentAmount",
    header: "Instalment amount",
    cell: ({ row }) => `${currency} ${formatFinancialNumber(row.original.instalmentAmount)}`,
  },
  { accessorKey: "instalmentDueDate", header: "Due date" },
  { accessorKey: "frequency", header: "Frequency", cell: ({ row }) => formatScheduleFrequency(row.original.frequency) },
  { accessorKey: "active", header: "Status", cell: ({ row }) => row.original.active ? "Active" : "Inactive" },
];

const LiabilityPaymentScheduleSection = ({ liabilityId, currency }: { liabilityId: string; currency: string }) => {
  const [formOpen, setFormOpen] = useState(false);
  const { data, isLoading, isError } = useGetLiabilityPaymentSchedules({
    liabilityId,
    page: 0,
    size: 10,
  });
  const createSchedule = useCreateLiabilityPaymentSchedule();
  const methods = useForm<CreateLiabilityPaymentScheduleFormData>({
    resolver: zodResolver(createLiabilityPaymentScheduleSchema),
    defaultValues: { liabilityId, active: true },
  });
  const registerNumeric: UseFormRegister<CreateLiabilityPaymentScheduleFormData> = (name, options) =>
    methods.register(name, {
      ...options,
      setValueAs: (value) => value === "" ? undefined : Number(value),
    });
  const columns = createColumns(currency);
  const table = useLegacyTable({
    data: data?.content ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    try {
      await createSchedule.mutateAsync(createLiabilityPaymentScheduleSchema.parse(values));
      methods.reset({ liabilityId, active: true });
      setFormOpen(false);
    } catch (error) {
      console.error("Failed to create liability payment schedule:", error);
    }
  });

  return (
    <section className="mt-8 border-t pt-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium">Scheduled payments</h2>
          <p className="text-sm text-gray-600">Manage planned instalments for this liability.</p>
        </div>
        <BlueButton
          label={formOpen ? "Close form" : "Add schedule payment"}
          button
          onClick={() => setFormOpen((open) => !open)}
        />
      </div>

      {formOpen && (
        <form onSubmit={onSubmit} className="mb-6 rounded-lg border bg-gray-50 p-5">
          <input type="hidden" {...methods.register("liabilityId")} />
          <div className="grid gap-x-5 md:grid-cols-3">
            <NumberInput
              label="Instalment amount"
              name="instalmentAmount"
              placeholder="Enter instalment amount"
              register={registerNumeric}
              error={methods.formState.errors}
              required
            />
            <DateInput
              label="Due date"
              name="instalmentDueDate"
              placeholder="YYYY-MM-DD"
              register={methods.register}
              error={methods.formState.errors}
              required
            />
            <SelectInput
              label="Frequency"
              name="frequency"
              placeholder="Select payment frequency"
              options={scheduleFrequencyOptions}
              control={methods.control}
              register={methods.register}
              error={methods.formState.errors}
              required
            />
          </div>
          <label className="mb-4 flex items-center gap-2 text-sm">
            <input type="checkbox" {...methods.register("active")} />
            Active
          </label>
          {createSchedule.isError && (
            <p role="alert" className="mb-3 text-sm text-red-600">
              Could not add this schedule payment. Please try again.
            </p>
          )}
          <div className="flex justify-end gap-3">
            <WhiteButton
              label="Cancel"
              button
              disabled={createSchedule.isPending}
              onClick={() => setFormOpen(false)}
            />
            <BlueButton
              label={createSchedule.isPending ? "Saving..." : "Save schedule"}
              disabled={createSchedule.isPending}
            />
          </div>
        </form>
      )}

      {isError ? (
        <p role="alert" className="text-sm text-red-600">Could not load scheduled payments.</p>
      ) : isLoading ? (
        <AssetResultsLoadingSpinner />
      ) : (data?.content.length ?? 0) > 0 ? (
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
            <thead className="bg-gray-50">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} scope="col" className="whitespace-nowrap px-4 py-3 font-medium text-gray-700">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-gray-100">
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="whitespace-nowrap px-4 py-3 text-gray-800">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="rounded-lg border border-dashed p-4 text-sm text-gray-600">
          No scheduled payments yet.
        </p>
      )}
    </section>
  );
};

export default LiabilityPaymentScheduleSection;
